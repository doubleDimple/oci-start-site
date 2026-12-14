/* OCI-Start guides 35–37 */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "instance-stop-audit",
    num: "35",
    published: "2026-12-14",
    stage: "security",
    readMin: 7,
    cover: "time",
    docs: [
      { zh: "在控制台筛选审计事件", en: "Filter Audit events", url: "https://docs.oracle.com/en-us/iaas/Content/Audit/Tasks/viewinglogevents.htm" },
      { zh: "审计事件里的字段", en: "Fields in an Audit event", url: "https://docs.oracle.com/en-us/iaas/Content/Audit/Reference/logeventreference.htm" },
      { zh: "实例电源动作的取值", en: "Instance action values", url: "https://docs.oracle.com/en-us/iaas/tools/oci-cli/latest/oci_cli_docs/cmdref/compute/instance/action.html" }
    ],
    zh: {
      title: "甲骨文实例突然被关机，怎么查是谁操作的？",
      shortTitle: "用审计日志查关机记录",
      summary: "从一条停机告警查到 API 调用。用时间、实例编号、动作参数和返回状态还原经过，再分清用户、定时任务和共享密钥能证明什么。",
      note: "早上 9 点 18 分，监控说网站断了。群里有人说「我刚才进过控制台，可我只看了一眼」。审计日志像值班记录员，能把「查了一下这台机器」和「发了一次关机请求」分别记下来。要查的是哪一条请求动了这台机器，先别按人名搜。",
      tags: ["Audit", "关机记录", "API 身份"],
      sections: [
        {
          id: "time",
          heading: "把告警时间换成审计页用的时间",
          consolePath: ["计算", "实例", "实例详情"],
          paragraphs: [
            "先确认 `lab-01` 是 `Stopped`。如果仍是 `Running`，网站故障也可能来自进程或网络。抄下区域、区间和完整的实例 OCID，再记下最后一次访问成功和第一次失败的时间。",
            "本例告警为北京时间 12 月 14 日 09:18，换成 UTC 要减八小时，得到当天 01:18。先查 01:00 到 01:30。凌晨 00:10 的北京时间换算后是前一天 16:10，跨天时记得改日期。"
          ],
          shot: {
            file: "audit-search.png",
            caption: "顶部搜索 Audit，在服务结果中打开审计。先切到实例所在区域。"
          }
        },
        {
          id: "filter",
          heading: "先找这台实例，再找操作",
          paragraphs: [
            "审计页按区间组织记录。如果入口打不开，请管理员确认你的身份有读取该区间审计事件的权限。能看实例详情的账号未必能读审计。"
          ],
          steps: [
            "选中目标区间和时间范围，先清空 User、Event type 等旧条件，应用筛选。",
            "在资源或关键字筛选里查实例 OCID。展开候选记录，在 `data.resourceId` 或请求路径中对照完整编号。",
            "看 `data.eventName` 和 `eventType`。留意 `InstanceAction` 或包含 `instanceaction` 的记录。单独的 `GetInstance` 和 `ListInstances` 只能说明发生过查询。"
          ],
          shot: {
            file: "audit-filters.png",
            caption: "① 选区间，⑤ 调时间，⑥ 应用。图中 User2 和 FusionApps 是另一套实验的值，排查实例时要清掉。"
          }
        },
        {
          id: "action",
          heading: "POST、STOP、200 各说了一件什么事？",
          paragraphs: [
            "同一个实例动作接口既能开机也能关机。看到一条 `instanceaction.end`，先展开原始事件。若开始和结束各有一条，用请求标识、关联标识和时间对照。",
            "只有一个失败的 `403` 请求，不能据此认定它关掉了机器。参数缺失时，把动作记为「待核实」，继续找同一请求的关联事件、状态变化和自动化执行记录。"
          ],
          comparison: {
            textColumns: true,
            caption: "演示记录的读法，实际字段以展开内容为准",
            headings: [
              "在哪里看",
              "示例",
              "能说明什么"
            ],
            rows: [
              [
                "data.request.action",
                "POST",
                "请求使用的 HTTP 方法，还看不出开还是关"
              ],
              [
                "data.request.parameters",
                "action 为 SOFTSTOP",
                "请求操作系统正常关机。STOP 则是断电停止"
              ],
              [
                "data.response.status",
                "200",
                "本次请求得到成功响应，还要核对最终状态"
              ],
              [
                "data.identity.principalName",
                "lab-ops",
                "签名身份的显示名，再核对 principalId"
              ]
            ]
          }
        },
        {
          id: "evidence",
          heading: "查到 lab-ops，还能往下查多远？",
          paragraphs: [
            "例子里 01:16:06 UTC 有一条匹配原机的关机请求，身份是 `lab-ops`，两分钟后监控告警。接下来查 `principalId` 是谁在用，结合认证方式、来源 IP、`userAgent` 和那一分钟的定时任务记录。"
          ],
          list: [
            "SDK 标识可能来自面板、脚本或人工运行的程序。多人共用一把密钥，云端通常只能追到共用身份。出口 IP 也可能由整间办公室共用。",
            "完全没找到时，先扩大时间范围并稍后再查。Oracle 说明新记录通常在 15 分钟内出现，处理时间会变。再核对云端通知、系统自身的关机日志和[闲置回收条件](./always-free-idle.html)。"
          ],
          callout: {
            type: "warn",
            title: "身份陌生时先保留证据",
            text: "记下事件 ID、请求 ID 和 UTC 时间，安全保存原始记录。请管理员核查异常凭据，按应急流程限制访问。对外求助时遮掉标识、邮箱和地址，不要公开完整日志。"
          }
        },
        {
          id: "oci-start",
          heading: "从 OCI-Start 的租户菜单打开审计日志",
          paragraphs: [
            "进入「OCI 租户管理」，找到 `Demo Lab`，点行尾更多菜单，选「审计日志」。如果有多个账号，先核对租户和区域。面板自己的登录日志只管谁进过面板，查云端请求要走这里。"
          ],
          shot: {
            file: "oci-audit-entry-zh.png",
            caption: "在租户这一行找「审计日志」。同一菜单还有流量和费用查询。"
          }
        },
        {
          id: "panel-time",
          heading: "用面板缩小范围，回到原始事件确认",
          paragraphs: [
            "按页面提示选 UTC 日期。截图里的服务端按北京时间显示行时间，09:16:06 对应前面的 01:16:06 UTC。换一台服务器部署时，先用已知的一次操作校准时间。",
            "中间一行有动作事件、名字和响应码，列表省略了目标编号和关机参数。用这些线索回控制台展开事件，确认对象和方向。想在下次变动时收到提醒，可以[设置事件邮件](./instance-event-email.html)。"
          ],
          shot: {
            file: "oci-audit-zh.png",
            caption: "中间是动作记录。前后两条都是读取操作，只凭这张摘要还不能确定发生了关机。"
          }
        }
      ]
    },
    en: {
      title: "Who stopped my Oracle Cloud instance? Trace the request in Audit",
      shortTitle: "Investigate a shutdown",
      summary: "Trace an outage to an API request using the time, VM ID, action and response. Learn what a user identity, automated job or shared key can prove.",
      note: "At 09:18 the site goes down. A teammate says, “I just opened the Console to look.” Audit can record a read and a power action separately. Start by finding the request that affected this particular VM. Filtering by a person’s name too early can hide the answer.",
      tags: ["Audit", "Power actions", "API identity"],
      sections: [
        {
          id: "time",
          heading: "Put the alert and the log on the same clock",
          consolePath: ["Compute", "Instances", "Instance details"],
          paragraphs: [
            "Check that `lab-01` is `Stopped`. A `Running` VM with an unavailable website may have a process or network problem. Save its region, compartment and full OCID, plus the last successful check and the first failed check.",
            "For this example, 09:18 on December 14 in Beijing is 01:18 UTC. Search 01:00 to 01:30 UTC first. A 00:10 Beijing alert is 16:10 UTC on the previous date. Move the date, too."
          ],
          shot: {
            file: "audit-search.png",
            caption: "Search for Audit and open the service result after selecting the VM’s region."
          }
        },
        {
          id: "filter",
          heading: "Filter by resource before looking for an action",
          paragraphs: [
            "Audit groups events by compartment. If the page is unavailable, ask an administrator about read access to audit events in the compartment. Instance access alone may be insufficient."
          ],
          steps: [
            "Select the compartment and time range. Clear old User and Event type filters, then apply.",
            "Filter by resource or search for the instance OCID. Expand candidate events and match the ID in `data.resourceId` or the request path.",
            "Check `data.eventName` and `eventType` for `InstanceAction` or `instanceaction`. A `GetInstance` or `ListInstances` entry shows a read."
          ],
          shot: {
            file: "audit-filters.png",
            caption: "Use 1 for compartment, 5 for time and 6 to apply. Clear the User2 and FusionApps values from this unrelated lab example."
          }
        },
        {
          id: "action",
          heading: "What do POST, STOP and 200 each tell you?",
          paragraphs: [
            "The same instance action API handles startup and shutdown. Expand the raw event behind `instanceaction.end`. If there are begin and end records, compare request or grouping identifiers and timestamps.",
            "A failed `403` request alone does not explain a shutdown. If the action is missing, mark it unknown and look for related events, state changes and automation logs."
          ],
          comparison: {
            textColumns: true,
            caption: "Reading an example event when these fields are present",
            headings: [
              "Field",
              "Example",
              "What it tells you"
            ],
            rows: [
              [
                "data.request.action",
                "POST",
                "The HTTP method alone does not identify a power action."
              ],
              [
                "data.request.parameters",
                "action is SOFTSTOP",
                "Requests a graceful shutdown. STOP powers off the VM."
              ],
              [
                "data.response.status",
                "200",
                "The request succeeded. Confirm the resulting state too."
              ],
              [
                "data.identity.principalName",
                "lab-ops",
                "Caller display name. Verify principalId as well."
              ]
            ]
          }
        },
        {
          id: "evidence",
          heading: "How far can you trace lab-ops?",
          paragraphs: [
            "Suppose the VM matches a shutdown request from `lab-ops` at 01:16:06 UTC, two minutes before the alert. Identify the principal by ID. Compare authentication type, IP, `userAgent` and scheduled jobs from that minute."
          ],
          list: [
            "An SDK can belong to a panel, script or interactive tool. A shared key may only identify a shared account. A whole office can share an outbound IP.",
            "If nothing appears, widen the range and retry later. New events usually appear within 15 minutes, with variable processing time. Check service notices, OS shutdown logs and [idle reclamation criteria](./always-free-idle.html)."
          ],
          callout: {
            type: "warn",
            title: "Preserve evidence for unexpected activity",
            text: "Keep event and request IDs, UTC timestamps and the original event in a secure location. Ask an admin to investigate suspicious credentials and restrict access under your incident procedure. Redact identifiers, emails and addresses before sharing."
          }
        },
        {
          id: "oci-start",
          heading: "Open cloud Audit in OCI-Start",
          paragraphs: [
            "In OCI tenancy management, open the row menu for `Demo Lab` and choose Audit logs. Check the tenancy and region. Local sign-in history tells you who entered the panel. This view queries OCI."
          ],
          shot: {
            file: "oci-audit-entry-en.png",
            caption: "Find Audit logs in the tenancy row menu, alongside traffic and cost queries."
          }
        },
        {
          id: "panel-time",
          heading: "Narrow the window and verify the raw event",
          paragraphs: [
            "Choose UTC dates as indicated. This demo server displays row times in Beijing time, so 09:16:06 matches 01:16:06 UTC. Check a known event to establish the display time zone on your deployment.",
            "The middle row lists an action, caller and status. It omits the target OCID and power parameters. Open the full event in the Console to confirm both. For future changes, [set up event emails](./instance-event-email.html)."
          ],
          shot: {
            file: "oci-audit-en.png",
            caption: "The middle row is an action between two reads. This summary alone cannot prove a shutdown."
          }
        }
      ]
    }
  },
  {
    id: "free-trial-checklist",
    num: "36",
    published: "2026-12-14",
    stage: "billing",
    readMin: 8,
    cover: "home",
    docs: [
      { zh: "试用结束时资源如何处理", en: "What happens when a trial ends", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier.htm" },
      { zh: "A1、块存储、对象存储的免费条件", en: "Compute, block and object storage allowances", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm" },
      { zh: "试用期限与赠金", en: "Free Trial duration and credits", url: "https://www.oracle.com/cloud/free/faq/" },
      { zh: "查看订阅信息", en: "View infrastructure subscriptions", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Concepts/infrastructure_subscriptions.htm" },
      { zh: "按服务分析成本", en: "Analyze costs by service", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Concepts/costanalysisoverview.htm" }
    ],
    zh: {
      title: "甲骨文免费账号试用期快结束了，哪些资源需要提前处理？",
      shortTitle: "试用到期前的资源清单",
      summary: "假设赠金还剩 75 美元、页面显示还有 5 天。先查哪些数据可能一起丢失，再盘点 A1、付费实例、磁盘和网站依赖，最后留一次恢复演练。",
      note: "你看到余额还有 75 美元，以为至少能安稳用到周末。赠金却有两个闹钟，一个看日历，一个看余额，哪个先响，试用就先结束。下面假设你还没升级付费，也打算继续用免费资源。今天先做一件事，把只存了一份的数据找出来。",
      tags: ["试用到期", "赠金余额", "资源盘点"],
      sections: [
        {
          id: "home",
          heading: "今天先记下截止时间和主区域",
          consolePath: ["账单和成本管理", "订阅"],
          paragraphs: [
            "在控制台首页查看试用提示，再打开订阅详情核对计划、可用赠金和结束时间。若已经是按量付费，试用赠金到期后超出免费范围的用量可能收费，直接按[费用分析](./cost-analysis.html)逐项查。",
            "点头像打开租户详情，记下 `Home region`，再列出其他用过的区域。符合条件的免费计算实例要看主区域。以为「名字带 A1 就能留下」，很容易漏掉在别处做过的测试。"
          ],
          shot: {
            file: "first-day-tenancy.png",
            caption: "在租户详情里找 Home region。Active 说明租户处于活动状态，试用日期要另查。"
          }
        },
        {
          id: "copies",
          heading: "别等最后一天才下载桶里的文件",
          paragraphs: [
            "进入「存储 → 对象存储 → 存储桶」，按区域和区间清点。把标准、低频访问、归档层放在一起看。假设相册 16 GB，数据库导出 6 GB，两个桶各自都不到 20 GB，合起来已经有 22 GB。"
          ],
          steps: [
            "先把不能丢的文件下载到独立、安全的位置。归档对象要提前安排恢复，别等倒计时只剩一小时。记录文件数量、大小，能校验哈希的再比一次。",
            "在独立目录解开一个备份包，用测试环境导入数据库，确认最新几条业务记录也在。再决定哪些副本可以移走，重新核对云端用量。"
          ],
          callout: {
            type: "warn",
            title: "这 2 GB 超额可能影响全部对象",
            text: "Oracle 免费资源文档明确写到，未升级且试用结束时对象存储超过 20 GB，全部对象都会被删除。不要假设只会删掉最后上传的 2 GB。同一租户里的另一个桶也在这次检查范围内。"
          }
        },
        {
          id: "compute",
          heading: "三台机器，先把 A1 单独相加",
          paragraphs: [
            "假设主区域里有三台机器，下面的表和文末项目截图对应。试用结束后还想用原有 A1，按 Oracle 目前列出的免费账户条件，提前把所有 A1 的总配置控制在 2 OCPU、12 GB 内。这里只统计 A1，一会儿还要查磁盘。"
          ],
          comparison: {
            textColumns: true,
            caption: "示例清单和处理顺序",
            headings: [
              "实例",
              "规格和用途",
              "到期前要办的事"
            ],
            rows: [
              [
                "web-01",
                "A1 1+6，主站",
                "核实主区域、导出数据、准备保留"
              ],
              [
                "lab-01",
                "A1 2+12，测试机已停",
                "仍计入配置清单，迁出测试数据再决定缩配或退役"
              ],
              [
                "api-01",
                "E4 4+32，接口服务",
                "单列付费资源，迁走接口并更新网站配置"
              ]
            ]
          },
          callout: {
            type: "warn",
            title: "关掉 lab-01 还不够",
            text: "两台 A1 合计 3+18。按官方试用结束规则，超过免费配置时，已有 A1 会全部被禁用，未升级则在 30 天后删除。别把这段时间当成可正常登录的备份期。"
          }
        },
        {
          id: "dependencies",
          heading: "留住了网站机，登录接口还在吗？",
          consolePath: ["账单和成本管理", "成本分析"],
          paragraphs: [
            "打开成本分析，时间拉到试用开始那天，按服务分组。用它提醒自己曾开过哪些服务，再回资源列表逐个核实。没有显示费用的资源也要检查，费用报表可能有延迟。"
          ],
          steps: [
            "沿着一次真实登录检查域名、负载均衡、网站、接口、数据库和文件。试用赠金创建的付费资源在未升级时会被回收。先试新接口，确认能登录、上传、读取，再撤旧依赖。",
            "本例三块引导卷 `50 + 100 + 50 = 200 GB`，已占满主区域免费块存储的示例额度。再有一块游离数据盘也要算，按[未附加云盘检查表](./unattached-volumes.html)核实去留。"
          ],
          shot: {
            file: "cost-analysis-report-settings.png",
            caption: "把日期扩到整个试用期。报表按 UTC 看，最终仍要回到实例、卷和桶的详情。"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 对照余额和倒计时",
          paragraphs: [
            "Redwood 界面选中对应账号，打开「账务与费用 → 我的赠金」。有多个额度池时，先找生效中的试用赠金，再读这一行的「剩余可用」和「有效期」。其他承诺额度的结束日期可能不同。",
            "图里总额 300 美元，已用 225 美元，剩余 75 美元。有效期末尾的 `Z` 表示 UTC。计划迁移时给验证和返工都留时间。查不到数据，回控制台确认订阅和读取权限。"
          ],
          shot: {
            file: "oci-credits-zh.png",
            caption: "红框圈出同一笔试用赠金的余额和结束时间。示例还剩 5 天，真实期限以账号为准。"
          }
        },
        {
          id: "panel-inventory",
          heading: "最后从实例表反查一次",
          paragraphs: [
            "回实例列表逐区域核对「架构」「CPU / 内存」「引导卷」。第一行和第三行的 A1 相加，第二行 E4 另列。面板的实例行看不到全部独立磁盘、桶和数据库，记得把前面的清单一起勾完。",
            "到期前一天再做一次增量备份，记下最后一笔测试订单。到期后从外网登录、查那笔订单、下载一份附件。三项都通过，再把清单归档。"
          ],
          shot: {
            file: "oci-inventory-zh.png",
            caption: "web-01 和 lab-01 都是 A1，api-01 用的是 E4。三块引导卷也要分别记账。"
          }
        }
      ]
    },
    en: {
      title: "Oracle Cloud Free Trial ending soon? Review these resources first",
      shortTitle: "Before trial credits expire",
      summary: "With five days and $75 left in a sample trial, check for data at risk, inventory A1s and paid resources, then prove you can restore the site.",
      note: "A balance of $75 can look like enough to get through the weekend. Trial credits have two alarms, the expiry date and the remaining balance. The first one to go off ends the trial. This checklist assumes you plan to stay on the free account. Start with data that exists in only one place.",
      tags: ["Trial end", "Credits", "Inventory"],
      sections: [
        {
          id: "home",
          heading: "Record the deadline and home region today",
          consolePath: ["Billing & Cost Management", "Subscriptions"],
          paragraphs: [
            "Read the trial notice on the Console home page. Review the plan, available credits and end time under subscription details. On a paid plan, usage outside eligible allowances may be billed after credits run out. Review [Cost Analysis](./cost-analysis.html).",
            "Open tenancy details from your profile and record the `Home region` and any other regions you used. Eligible Always Free compute belongs in the home region. Check test deployments elsewhere, even if the shape says A1."
          ],
          shot: {
            file: "first-day-tenancy.png",
            caption: "Find Home region on tenancy details. Active is the tenancy state. Check the trial deadline separately."
          }
        },
        {
          id: "copies",
          heading: "Download irreplaceable objects first",
          paragraphs: [
            "Open Storage → Object Storage → Buckets. Inventory regions and compartments. Count Standard, Infrequent Access and Archive data together. A 16 GB photo library and 6 GB of database exports in different buckets add up to 22 GB."
          ],
          steps: [
            "Copy essential files to independent secure storage. Allow time to restore archived objects. Record counts and sizes and compare checksums where available.",
            "Unpack a backup into a separate directory. Import the database into a test environment and verify recent records. Only then decide which copies to remove and check usage again."
          ],
          callout: {
            type: "warn",
            title: "An overage can affect every object",
            text: "Oracle states that all objects will be deleted if an unupgraded trial ends above its 20 GB Object Storage limit. The impact extends beyond the last 2 GB uploaded. Include other buckets in the tenancy."
          }
        },
        {
          id: "compute",
          heading: "Add the A1s separately from the other VMs",
          paragraphs: [
            "Suppose the home region has the three VMs shown in the panel below. To keep eligible A1s after an unupgraded trial, Oracle specifies no more than 2 OCPUs and 12 GB across all provisioned A1s before expiry. Check disks separately."
          ],
          comparison: {
            textColumns: true,
            caption: "Sample inventory and decisions",
            headings: [
              "VM",
              "Shape and workload",
              "Before expiry"
            ],
            rows: [
              [
                "web-01",
                "A1 1 + 6, website",
                "Confirm region, export data and plan to keep it."
              ],
              [
                "lab-01",
                "A1 2 + 12, stopped test VM",
                "Include it in the total. Export data before resizing or retiring it."
              ],
              [
                "api-01",
                "E4 4 + 32, API",
                "Migrate this paid workload and change the website’s API endpoint."
              ]
            ]
          },
          callout: {
            type: "warn",
            title: "Stopping lab-01 leaves it provisioned",
            text: "The A1 total is 3 + 18. Oracle says existing A1s over the trial transition allowance are all disabled and deleted after 30 days unless upgraded. Do not count on access during that interval."
          }
        },
        {
          id: "dependencies",
          heading: "Will the website’s dependencies survive?",
          consolePath: ["Billing & Cost Management", "Cost Analysis"],
          paragraphs: [
            "Set the start date to the beginning of the trial and group costs by service. Use the report as a reminder and verify the actual resources. Include zero-cost entries and allow for reporting delays."
          ],
          steps: [
            "Trace a login through DNS, load balancer, web server, API, database and file storage. Paid resources provisioned with trial credits are reclaimed without an upgrade. Test sign-in, upload and retrieval through the new path before retiring the old one.",
            "Boot volumes of `50 + 100 + 50 = 200 GB` already use the example home-region allowance. Count any detached data volumes too. Use the [unattached volume checklist](./unattached-volumes.html)."
          ],
          shot: {
            file: "cost-analysis-report-settings.png",
            caption: "Include the whole trial in the UTC report. Confirm results against actual VMs, volumes and buckets."
          }
        },
        {
          id: "oci-start",
          heading: "Compare remaining credit and days in OCI-Start",
          paragraphs: [
            "Select the account in Redwood and open Billing → My Credits. If there are several pools, find the active trial promotion. Read the remaining amount and validity dates on the same row. Other commitments can have different end dates.",
            "The example shows $300 granted, $225 used and $75 remaining. A trailing `Z` denotes UTC. Leave time to validate and retry migrations. If the panel is empty, verify subscription access in the Console."
          ],
          shot: {
            file: "oci-credits-en.png",
            caption: "Read the balance and end date of the same trial credit. The five days shown belong to the demo account."
          }
        },
        {
          id: "panel-inventory",
          heading: "Cross-check the instance inventory",
          paragraphs: [
            "Review architecture, CPU, memory and boot volume by region. Add the A1s in rows one and three, then handle E4 separately. The VM list alone cannot account for detached disks, buckets and databases.",
            "Take a final incremental backup before expiry and record a test order. After the transition, sign in externally, read the order and download an attachment. Keep that record with your inventory."
          ],
          shot: {
            file: "oci-inventory-en.png",
            caption: "Both web-01 and lab-01 use A1. The middle VM uses E4. Count all three boot disks separately."
          }
        }
      ]
    }
  },
  {
    id: "unattached-volumes",
    num: "37",
    published: "2026-12-14",
    stage: "storage",
    readMin: 6,
    cover: "attached",
    docs: [
      { zh: "终止实例时保留哪些卷", en: "Volumes retained on termination", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/terminatinginstance.htm" },
      { zh: "分离块存储卷", en: "Detach a block volume", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/detachingavolume.htm" },
      { zh: "删除块存储卷的影响", en: "Consequences of deleting a block volume", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/deletingavolume.htm" },
      { zh: "删除引导卷的影响", en: "Consequences of deleting a boot volume", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/delete-bv-boot-volume.htm" },
      { zh: "从引导卷备份恢复", en: "Restore a boot volume backup", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/create-restore-bv-boot-volume-backup.htm" }
    ],
    zh: {
      title: "甲骨文云盘显示未附加，这些磁盘能不能删？",
      shortTitle: "判断未附加的云盘能否删除",
      summary: "看到一块 50 GB 的旧盘，先分清可用、已附加和系统挂载，再按卷编号追查它原来存了什么。用两块数据盘和两块引导卷做一次清点。",
      note: "你把旧电脑的移动硬盘拔下来，搁在抽屉里。问它「现在连着哪台电脑？」它能回答「一台也没有」。再问「里面那份相册还有别的副本吗？」它可答不上来。云盘列表里的「未附加」也只回答了第一个问题。",
      tags: ["未附加", "引导卷", "数据盘"],
      sections: [
        {
          id: "type",
          heading: "先看是数据盘，还是旧机器的系统盘",
          consolePath: ["存储", "块存储", "块存储卷或引导卷"],
          paragraphs: [
            "选对区域、区间和可用性域。把 `Block Volumes` 和 `Boot Volumes` 两页都打开。数据盘可能存着上传目录，引导卷里也可能有网站配置、证书和放在用户目录的数据库导出。",
            "终止实例后，默认会保留引导卷，具体取决于当时的选项。所以旧机已经不在，盘还在，完全有可能。先记下卷名称、卷 OCID、大小、创建时间和标签。同样叫 `web-old` 的两块盘，编号仍然不同。"
          ],
          shot: {
            file: "boot-volume-backup-storage.png",
            caption: "从 Block Volumes 进入块存储，分别查看数据卷和引导卷。备份另有列表。"
          }
        },
        {
          id: "attached",
          heading: "Available 说的是「我准备好了」",
          paragraphs: [
            "打开数据盘详情。绿色 `Available` 指卷的生命周期状态。点 `Attached instances`，查看所有关联实例、附件状态和设备路径。一块还在被网站使用的盘，也能显示 Available。"
          ],
          steps: [
            "如果有 `Attached` 记录，记下实例编号，联系使用人确认用途。正在附加或分离时先等操作结束。",
            "如果列表是空的，先确认自己能查看相关实例与附件，页面没有加载错误。再去核对历史记录和备份，暂时标为「待确认」。"
          ],
          shot: {
            file: "volume-available.png",
            caption: "标题旁的 Available 和红框里的 Attached instances 分属两件事。图中还有近期备份提醒。"
          }
        },
        {
          id: "linux",
          heading: "系统里看不到目录，盘就空了吗？",
          paragraphs: [
            "例子里的 `web-data` 已连到 `web-01`。云平台先把设备交给主机，Linux 再把文件系统接到某个目录，叫作挂载。可能上一步已经做好，下一步却没做。",
            "只在已确认的关联机器上执行下面的只读查询。看磁盘和下层分区的文件系统、UUID、挂载点。空白的挂载点可能属于未挂载的旧分区，也可能经过 LVM 或加密层。还有程序会直接用块设备。"
          ],
          code: {
            label: "查看设备和当前挂载关系",
            content: "lsblk -f\nfindmnt"
          },
          callout: {
            type: "warn",
            title: "原盘上别试格式化",
            text: "先对照[数据盘挂载教程](./mount-data-volume.html)认设备。用途不明时不要初始化、格式化或为了验证而强行分离。"
          }
        },
        {
          id: "proof",
          heading: "准备删除前，找齐三份证据",
          paragraphs: [
            "假设 `archive-2025` 已确认没有附件。用卷 OCID 在[审计日志](./instance-stop-audit.html)里找过去的附加和分离操作，结合迁移记录找原来的使用人。日志查不到就保留疑问。"
          ],
          steps: [
            "**用途对上了。** 使用人确认旧相册已经迁出，线上配置、备份任务和定期归档都不再指向它。",
            "**副本能读。** 对照源卷 OCID 和最后写入时间，找到足够新的可用备份。重要数据应恢复到独立环境，抽查最新文件和记录。恢复卷可能另占容量并产生费用。",
            "**允许退役。** 保留期已过，负责人确认可以删。只对这一块卷重新核对区域、类型和完整编号，确认没有新附件，再按变更流程处理。"
          ],
          callout: {
            type: "warn",
            title: "有一项说不清就先保留",
            text: "删除卷会永久删除卷上的数据。需要保留旧系统时先读[引导卷备份与恢复](./boot-volume-backup.html)。只看到「备份成功」还缺一次实际恢复验证。"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 比较两块数据盘",
          paragraphs: [
            "Redwood 里打开「块存储与快照 → 独立数据盘」。这两块都是 50 GB、状态都为 `AVAILABLE`。第一行 `web-data` 有实例名和设备路径，第二行 `archive-2025` 显示「未挂载」。",
            "这一列读的是云端关联关系。第一行要去 Linux 检查目录，第二行先按卷编号核实用途。顶部容量统计仍会把已分配的两块盘加起来。"
          ],
          shot: {
            file: "oci-volume-zh.png",
            caption: "同为 AVAILABLE，只有 web-data 关联到 web-01。红框里的 archive-2025 仍需核实历史用途。"
          }
        },
        {
          id: "panel-boot",
          heading: "再看引导卷，别把旧系统当空盘",
          paragraphs: [
            "切到「引导卷」，看「关联实例」。`web-01` 的系统盘继续留用，`web-old` 标了「游离未挂载」。如果迁移记录只说搬了网站目录，还要确认系统盘里的定时任务、配置和历史导出是否已经带走。",
            "这次清点的结论可以是「两块在用、两块待核实、今天删除零块」。把卷编号和下次复核日期记好，下一次就不必从名字重新猜起。"
          ],
          shot: {
            file: "oci-boot-zh.png",
            caption: "web-old 后面没有关联实例。快照和原卷分开查看，核对编号和时间再判断。"
          }
        }
      ]
    },
    en: {
      title: "Can I delete an unattached Oracle Cloud volume?",
      shortTitle: "Review unattached disks",
      summary: "Review two data disks and two boot disks by ID. Understand Available, attachment and Linux mounts before deciding whether a 50 GB volume can go.",
      note: "Unplug a portable drive and put it in a drawer. Ask it “Which computer are you connected to?” and it can answer “None.” Ask “Is this my only copy of the photos?” and it has no idea. An unattached label only answers the first question.",
      tags: ["Unattached volumes", "Boot disks", "Data disks"],
      sections: [
        {
          id: "type",
          heading: "Identify the type of disk",
          consolePath: ["Storage", "Block Storage", "Block Volumes or Boot Volumes"],
          paragraphs: [
            "Choose the correct region, compartment and availability domain. Open both `Block Volumes` and `Boot Volumes`. Uploads may be on a data disk, while the boot disk can hold site configuration, certificates and database exports.",
            "By default OCI preserves a boot volume at termination, subject to the choices made then. The old VM can be gone while the disk remains. Record the volume name, OCID, size, creation time and tags. Two volumes called `web-old` still have distinct IDs."
          ],
          shot: {
            file: "boot-volume-backup-storage.png",
            caption: "Open Block Volumes and check both data and boot disks. Backups have separate lists."
          }
        },
        {
          id: "attached",
          heading: "Available means the disk is ready",
          paragraphs: [
            "Open a data volume. The green `Available` badge describes its lifecycle. Select `Attached instances` and inspect every attached VM, connection state and device path. A busy website disk can also show Available."
          ],
          steps: [
            "If a record says `Attached`, note the instance ID and check with the owner. Wait for any attachment or detachment in progress.",
            "If the list is empty, verify access to the related VMs and attachments and check for loading errors. Mark the volume for review while you check its history and backups."
          ],
          shot: {
            file: "volume-available.png",
            caption: "The Available badge and the Attached instances tab answer different questions. Note the backup warning too."
          }
        },
        {
          id: "linux",
          heading: "What if Linux shows no mount point?",
          paragraphs: [
            "Here `web-data` is attached to `web-01`. OCI presents a device to the VM. Linux then makes a filesystem accessible at a directory, a step called mounting. The first can happen without the second.",
            "Run these read-only checks on the confirmed VM. Inspect the disk and its partitions for filesystem types, UUIDs and mount points. A blank mount point can hide an unmounted partition, a logical volume or encryption. Some applications use raw devices."
          ],
          code: {
            label: "Inspect devices and current mounts",
            content: "lsblk -f\nfindmnt"
          },
          callout: {
            type: "warn",
            title: "Keep formatting tools away from the original",
            text: "Use the [mount guide](./mount-data-volume.html) to identify the device. Avoid initializing, formatting or forcibly detaching a disk to find out what it contains."
          }
        },
        {
          id: "proof",
          heading: "Collect three pieces of evidence",
          paragraphs: [
            "Suppose `archive-2025` has no attachments. Search [Audit](./instance-stop-audit.html) by volume OCID for past attachments and detachments. Check migration notes for the owner. An empty history leaves the question open."
          ],
          steps: [
            "**Confirm ownership.** The owner verifies the photo migration and checks that production, backup and archive jobs no longer need the disk.",
            "**Prove the copy works.** Match the source OCID and last write to a recent available backup. Restore important data separately and check recent files. Restored volumes can consume capacity and incur charges.",
            "**Confirm retirement.** Check retention requirements and owner approval. Verify the region, type, full ID and absence of new attachments one last time on this individual volume."
          ],
          callout: {
            type: "warn",
            title: "Keep it if any check is unresolved",
            text: "Volume deletion permanently removes its contents. For an old OS, see [boot volume backup and restore](./boot-volume-backup.html). A successful backup status still needs a restore test."
          }
        },
        {
          id: "oci-start",
          heading: "Compare two data disks in OCI-Start",
          paragraphs: [
            "In Redwood, open Block Storage and the data volume tab. Both disks are 50 GB and `AVAILABLE`. The first, `web-data`, lists a VM and device path. The second, `archive-2025`, has no attachment in the panel.",
            "The column reports cloud attachment. Check the Linux mount for the first disk and ownership by ID for the second. Both provisioned volumes contribute to the displayed storage total."
          ],
          shot: {
            file: "oci-volume-en.png",
            caption: "Both are AVAILABLE. Only web-data shows web-01. Investigate archive-2025 before taking action."
          }
        },
        {
          id: "panel-boot",
          heading: "Review detached boot disks separately",
          paragraphs: [
            "Switch to Boot Volumes and check the associated instance. Keep the boot disk for `web-01`. For the detached `web-old` disk, check whether the migration included scheduled jobs, configuration and old exports as well as site files.",
            "A valid outcome here is two disks in use, two pending review and zero deletions today. Store the IDs and a review date so the next person can pick up where you left off."
          ],
          shot: {
            file: "oci-boot-en.png",
            caption: "web-old has no associated VM. Check backup source IDs and dates separately."
          }
        }
      ]
    }
  }
);
