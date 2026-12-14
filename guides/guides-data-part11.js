/* OCI-Start guides 32–34 */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "arm-start-capacity",
    num: "32",
    published: "2026-12-14",
    stage: "ops",
    readMin: 7,
    cover: "start",
    docs: [
      { zh: "启动已停止的实例", en: "Start a stopped instance", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/restartinginstance-start-instance.htm" },
      { zh: "停止、启动和重新引导", en: "Stop, start and reboot instances", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/restartinginstance.htm" },
      { zh: "主机容量不足的处理建议", en: "Troubleshoot host capacity", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm" },
      { zh: "实例停机期间如何计费", en: "Billing while an instance is stopped", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/resource-billing-stopped-instances.htm" }
    ],
    zh: {
      title: "甲骨文 ARM 关机后再也开不起来了，怎么办？",
      shortTitle: "ARM 关机后无法启动",
      summary: "昨晚还能用的 A1，今天一点启动就提示 Out of host capacity。先认准原机，再读报错、安排重试，最后从外网确认网站真的回来了。",
      note: "昨晚你在控制台点了「停止」，心想电脑关了，明早再开就行。早上一看，实例名字和硬盘都在，点「启动」却提示没位置。机房值班员大概会这样解释，「你的机器档案和磁盘我还留着。要让它重新跑起来，我得先找到一台能分出这些 CPU 和内存的宿主机。」先保住手里这份档案。",
      tags: ["ARM 开机", "容量不足", "后台轮询"],
      sections: [
        {
          id: "identify",
          heading: "先看名字旁边那枚状态标签",
          consolePath: ["计算", "实例", "实例详情"],
          paragraphs: [
            "假设关掉的是东京的 `lab-01`。同名机器可以有好几台。点进详情，抄下区域、可用性域、规格和 OCID。OCID 是云端给这台实例的唯一编号，改名后依然认得它。"
          ],
          steps: [
            "看到 `Stopped`，再核对规格是 `VM.Standard.A1.Flex`，继续往下走。",
            "还在 `Stopping` 或 `Starting`，等这次动作结束再刷新。已经 `Running` 就跳到[服务检查](#running)。",
            "如果显示 `Terminated`，这台实例的生命周期已经结束。找不到原机时先[按区域和区间查找](./find-existing-instance.html)，别拿同名的另一台试按钮。"
          ],
          shot: {
            file: "arm-stopped.png",
            caption: "看标题旁的 Stopped 和详情里的 OCID。官方示例用的是悉尼的标准机，操作前请核对自己那台 A1。"
          }
        },
        {
          id: "start",
          heading: "只点一次「启动」，把云端的答复留全",
          paragraphs: [
            "点右上角 `Start`，按提示确认。等页面回话。如果出现红色提示，展开详情，记下英文原文、发生时间和请求 ID。只截「启动失败」四个字，下次很难分清卡在哪一步。",
            "停止虚拟机后，原先的计算容量可能已被释放。可用性域就像这台机器所在的机房，启动要在那里找到符合原规格的容量。把网页右上角切到大阪，只会让你去看大阪的机器。"
          ],
          shot: {
            file: "arm-start.png",
            caption: "点原实例详情页的 Start。进入创建实例向导，走的就是另一条流程了。"
          },
          callout: {
            type: "warn",
            title: "别用终止来试运气",
            text: "终止会结束原机，重建也需要容量。保留的引导卷、数据盘等仍可能产生费用，停机后也要看[费用明细](./cost-analysis.html)。"
          }
        },
        {
          id: "error",
          heading: "哪些报错值得等一等？",
          paragraphs: [
            "前两天刚创建成功，只能说明当时有位置。免费额度回答「这笔用量怎么算」，服务限制回答「这个账号能申请多少」，宿主机容量回答「这里眼下放不放得下」。"
          ],
          comparison: {
            textColumns: true,
            caption: "同一颗启动按钮，三种处理办法",
            headings: [
              "提示里的关键词",
              "先确认",
              "接下来怎么做"
            ],
            rows: [
              [
                "Out of host capacity",
                "原机仍是 Stopped",
                "隔一段时间再试一次，没有保证成功的时刻"
              ],
              [
                "LimitExceeded 或 QuotaExceeded",
                "报错里的资源名和范围",
                "查服务限制和区间配额，先解决触发上限的原因"
              ],
              [
                "NotAuthorizedOrNotFound",
                "区域、原机编号和调用身份",
                "请管理员核对该区间的电源操作权限"
              ]
            ]
          },
          callout: {
            type: "tip",
            title: "连第一次创建都没成功？",
            text: "列表里从来没有这台机器，先读[新建 A1 的报错对照](./a1-launch-errors.html)。本文的启动任务必须指向已经存在的实例。"
          }
        },
        {
          id: "running",
          heading: "亮起 Running 后，试一次真正的访问",
          paragraphs: [
            "状态变成 `Running`，相当于云端说「电源接上了」。操作系统还要启动，数据库可能在检查文件，网站进程也许还没起来。给它一点时间，用平时的账号登录，核对开机时间。"
          ],
          steps: [
            "在 Linux 上执行 `uptime`。如果这台机用 systemd 管理 Nginx，再执行 `systemctl is-active nginx`，正常应返回 `active`。",
            "用手机流量打开自己的站点，点进一个需要读数据库的页面。只出现 Nginx 欢迎页，说明还没到你的业务。连接超时再[分层检查端口](./vcn-firewall-ports.html)。"
          ],
          shot: {
            file: "arm-running.png",
            caption: "同一台示例机已变成 Running。云端状态、系统登录、业务页面要分别确认。"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 里找到关掉的那一台",
          paragraphs: [
            "打开「实例与引导卷」，选好租户和区域。图里有三行，网站机 `web-01` 还在工作，第三行 `lab-01` 才是目标。鼠标停在操作图标上，确认提示是「启动」再点。",
            "确认框会把实例编号再念一遍。对上刚才抄下的完整 OCID，普通开机直接确认即可。若已在控制台启动成功，这里刷新就够了。"
          ],
          shot: {
            file: "oci-start-row-zh.png",
            caption: "左框认机器，右框认启动按钮。示例中的另外两台不用操作。"
          }
        },
        {
          id: "panel-retry",
          heading: "确认是容量不足，再安排后台轮询",
          paragraphs: [
            "轮询就是让后台替你隔一会儿再问一次「这台原机现在能开了吗？」开通前想好，窗口内一旦有位置，机器可能在你不看屏幕时自动开机，开机自启的定时脚本也会跟着跑。"
          ],
          steps: [
            "展开「后台轮询启动」。图中 `300` 秒是每隔约五分钟尝试一次，`2-4` 表示服务端当地时间凌晨两点起、四点前。先核对部署环境的时区。",
            "只加入一个任务。回来先看任务记录，再按原 OCID 刷新实例。若任务暂停，读最后一次错误。改成权限或配额提示时就按上表处理。"
          ],
          shot: {
            file: "oci-start-zh.png",
            caption: "启动框上半部是原机编号，下半部是重试间隔和时段。这里的数字只演示填法。"
          },
          callout: {
            type: "tip",
            title: "任务完成后还有一步",
            text: "云端接受启动请求时，面板就可能结束任务。回到[运行检查](#running)，直到你的网站也能正常打开。"
          }
        }
      ]
    },
    en: {
      title: "My Oracle Cloud Arm VM won’t start again after a shutdown",
      shortTitle: "Restart a stopped Arm VM",
      summary: "Follow a stopped A1 from an Out of host capacity error to a safe retry. Keep the original instance and verify the website from outside the VM.",
      note: "Yesterday you stopped the VM for the night. Today its name and disk are still there, but Start reports a capacity error. Think of the host scheduler saying, “I have your VM’s details and its disk. I still need a host with enough CPU and memory to run it.” Keep the original VM while you work out what failed.",
      tags: ["Arm startup", "Host capacity", "Retries"],
      sections: [
        {
          id: "identify",
          heading: "Read the state next to the name",
          consolePath: ["Compute", "Instances", "Instance details"],
          paragraphs: [
            "Suppose you stopped `lab-01` in Tokyo. Names can repeat. Open its details and record the region, availability domain, shape and OCID. That last value identifies this particular VM even after a rename."
          ],
          steps: [
            "Continue if the state is `Stopped` and the shape is `VM.Standard.A1.Flex`.",
            "For `Stopping` or `Starting`, let the transition finish and refresh. For `Running`, go to the [service checks](#running).",
            "A `Terminated` instance has reached the end of its lifecycle. If you cannot find the original, [check region and compartment](./find-existing-instance.html) before touching a namesake."
          ],
          shot: {
            file: "arm-stopped.png",
            caption: "Find Stopped beside the title and the OCID below. This lab uses a standard VM in Sydney. Check your own A1."
          }
        },
        {
          id: "start",
          heading: "Select Start once and save the response",
          paragraphs: [
            "Select `Start` at the top right and confirm if prompted. Expand any error and save the exact message, timestamp and request ID. A screenshot of a generic failure toast misses the useful part.",
            "Stopping a VM can release its compute capacity. A new start needs room for the requested shape in its availability domain. Changing the Console region to Osaka just opens the Osaka inventory."
          ],
          shot: {
            file: "arm-start.png",
            caption: "Start is on the original instance page. The launch wizard creates a separate VM."
          },
          callout: {
            type: "warn",
            title: "Keep Terminate out of this test",
            text: "Termination ends the original VM. A replacement also needs capacity. Retained boot and data volumes can still incur charges. Check [cost details](./cost-analysis.html) while you wait."
          }
        },
        {
          id: "error",
          heading: "Which errors are worth retrying?",
          paragraphs: [
            "A successful launch two days ago tells you what was available then. A free allowance affects billing, a service limit caps your requests, and host capacity determines whether the VM can be placed now."
          ],
          comparison: {
            textColumns: true,
            caption: "Three responses to the same Start button",
            headings: [
              "Message",
              "Check first",
              "Next step"
            ],
            rows: [
              [
                "Out of host capacity",
                "VM still Stopped",
                "Retry later. There is no guaranteed time slot."
              ],
              [
                "LimitExceeded or QuotaExceeded",
                "Resource and scope in the error",
                "Review service limits and compartment quotas before retrying."
              ],
              [
                "NotAuthorizedOrNotFound",
                "Region, OCID and caller",
                "Check permission for power actions in this compartment."
              ]
            ]
          },
          callout: {
            type: "tip",
            title: "No VM was ever created?",
            text: "See [A1 launch errors](./a1-launch-errors.html). A start task requires an existing instance."
          }
        },
        {
          id: "running",
          heading: "Once Running appears, test a real request",
          paragraphs: [
            "`Running` means the VM has power. The OS may still be booting and the database may be checking its files. Allow time for startup, then sign in and check the boot time."
          ],
          steps: [
            "Run `uptime` on Linux. If systemd manages Nginx here, `systemctl is-active nginx` should return `active`.",
            "Over cellular data, open a page that reads from the database. An Nginx welcome page only proves the web server answered. For timeouts, [trace the port](./vcn-firewall-ports.html)."
          ],
          shot: {
            file: "arm-running.png",
            caption: "The same lab VM now shows Running. Verify the OS login and application separately."
          }
        },
        {
          id: "oci-start",
          heading: "Locate the stopped VM in OCI-Start",
          paragraphs: [
            "Open Instances and Boot Volumes and select the tenancy and region. The website on `web-01` is live. In this example you want `lab-01` on the third row. Hover over the action to confirm it says Start.",
            "The dialog repeats the OCID. Match the full value with your notes. For an ordinary start, confirm once. If you already started it in the Console, just refresh."
          ],
          shot: {
            file: "oci-start-row-en.png",
            caption: "Match the VM on the left with its Start action on the right. Leave the other two alone."
          }
        },
        {
          id: "panel-retry",
          heading: "Schedule retries only for a capacity error",
          paragraphs: [
            "Polling asks “Can this same VM start now?” at intervals. During the window, the VM may start unattended, along with any scheduled scripts configured to run at boot."
          ],
          steps: [
            "Enable background start polling. `300` seconds is about five minutes between attempts. `2-4` means 02:00 up to, but excluding, 04:00 in the server’s time zone. Check that clock first.",
            "Queue one task. Check the task history and refresh the original OCID. If it pauses, read the last error. Resolve permission or quota issues before resuming."
          ],
          shot: {
            file: "oci-start-en.png",
            caption: "Check the OCID above the polling controls. The two Chinese fields in this build are seconds between attempts and hours of operation."
          },
          callout: {
            type: "tip",
            title: "One last check after the task finishes",
            text: "The task can finish when OCI accepts the request. Return to the [running checks](#running) and verify your own site."
          }
        }
      ]
    }
  },
  {
    id: "find-existing-instance",
    num: "33",
    published: "2026-12-14",
    stage: "ops",
    readMin: 6,
    cover: "explorer",
    docs: [
      { zh: "按区间列出实例", en: "List instances by compartment", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/list-instances.htm" },
      { zh: "租户资源浏览器", en: "Explore resources in a compartment", url: "https://docs.oracle.com/en-us/iaas/Content/General/Concepts/compartmentexplorer.htm" },
      { zh: "主区域和订阅区域", en: "Home and subscribed regions", url: "https://docs.oracle.com/en-us/iaas/Content/GSG/Concepts/working-with-regions.htm" },
      { zh: "实例和网络操作所需权限", en: "Compute and network permissions", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/Reference/corepolicyreference.htm" }
    ],
    zh: {
      title: "甲骨文实例明明还在，为什么 OCI-Start 里看不到？",
      shortTitle: "找回列表里缺少的实例",
      summary: "网站还能打开，面板里却少了一台机器。拿实例 OCID 做对照，逐项排除区域、区间、API 权限和本地同步问题。",
      note: "你问「我的 web-01 呢？」控制台可能回答「我用管理员账号，在东京的 sites 区间看见它了」。面板却回答「你给我的那把钥匙，只让我去大阪查了一遍」。把两边省略掉的半句话补上，往往就知道该去哪儿找。",
      tags: ["同步区域资源", "实例列表", "区间"],
      sections: [
        {
          id: "record",
          heading: "在控制台给这台机器记一张小卡片",
          consolePath: ["计算", "实例", "实例详情"],
          paragraphs: [
            "先从你平时能看到机器的控制台进去。右上角选实际部署区域，左侧选区间 `Compartment`，清空名称、状态和标签筛选。别只看网页能不能打开，域名前面有缓存时，原站停了也可能看得到旧页面。"
          ],
          steps: [
            "点开 `web-01`，记下租户、区域代号 `ap-tokyo-1`、区间路径和实例 OCID。区间像文件夹，东京和大阪的机器都可以放在同一个文件夹里。",
            "核对实例状态和主网卡上的公网地址。示例为 `192.0.2.20`。IP 可以变，重建的实例也可以沿用旧名字，最后用 OCID 定案。"
          ],
          shot: {
            file: "concepts-free-tier-instance-list.png",
            caption: "看当前 Compartment 和实例行。记录实例 OCID 时要进入实例详情，别复制成区间 OCID。"
          }
        },
        {
          id: "explorer",
          heading: "记不清建在哪儿，用租户资源浏览器",
          paragraphs: [
            "在控制台顶端搜索 `Tenancy Explorer`。如果登录后默认落到主区域，不用急着重新订阅。主区域是账号最初设定的区域，实例还可能在别的已订阅区域。"
          ],
          steps: [
            "打开租户资源浏览器，选一个已知的上级区间。有子区间时勾选 `Show resources in subcompartments`。",
            "按资源类型筛选 `Instances`，找到目标后读这一行的 `Region`，再切回该区域的计算实例页核实。"
          ],
          shot: {
            file: "find-instance-region.png",
            caption: "左边可包含子区间，右边要连着看类型、状态、区域。图中同名引导卷还在，实例却已进入终止流程。"
          },
          callout: {
            type: "tip",
            title: "刚创建或移动过机器？",
            text: "资源浏览器依赖搜索索引，只显示支持搜索且当前身份可见的资源。新变更可能晚一点出现。请回到目标区间的实例详情核实。"
          }
        },
        {
          id: "identity",
          heading: "管理员看得见，导入的用户看得见吗？",
          paragraphs: [
            "打开控制台的用户资料，核对当前身份。再在自己保管的 API 配置里找 `user` 和 `tenancy` 两项，分别对应调用用户和租户。只在本地比对编号，不用把配置或私钥发给任何人。",
            "比如管理员能打开 `sites`，专用用户只获准查看 `test`。这时即使两边都选东京，专用用户也列不出网站机。请管理员按[专用用户限权教程](./restrict-api-access.html)检查用户组、区间和读取实例、网卡及引导卷的权限。"
          ],
          list: [
            "**所有区域都认证失败**，检查用户、密钥指纹、签名时间和配置是否成套，按[导入教程](./api-key-least-privilege.html)核对。",
            "**只缺某个区间的机器**，先记录区间路径和缺少的 OCID。已经能正常查询的其他区域不需要重新导入。"
          ]
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 同步机器所在的区域",
          paragraphs: [
            "在 OCI-Start 打开租户列表，进入对应账号的「租户区域」。同步会用已保存的 API 身份，查询该区域根区间和能访问的子区间，把结果更新到本地列表。"
          ],
          steps: [
            "找到 `Demo Lab` 的 `ap-tokyo-1`。如果只看到大阪，先清掉区域搜索，再对照控制台的区域订阅和导入记录。",
            "鼠标移到这一行的循环箭头，确认提示「同步」，点一次，等「同步区域资源」结束。若页面提示等待超时，过一会儿刷新看看。"
          ],
          shot: {
            file: "oci-sync-zh.png",
            caption: "东京这行显示「未同步」。要点的是右边的同步图标，旁边的加号会进入另一项任务。"
          }
        },
        {
          id: "panel-check",
          heading: "同步完，怎样证明找回了原机？",
          paragraphs: [
            "从东京这行打开实例列表，清掉搜索词。图里出现一台 `web-01`，规格是 `1 C / 6 GB`，公网地址和卡片相符。打开实例的操作窗口核对完整 OCID，核对完直接取消，别提交变更。",
            "如果还少这一台，记下这次同步时间、区域、缺少的区间和脱敏后的错误。对照同一区间另一台机器，能区分「整个区间都没返回」和「只有这一条没更新」。带着这些线索查服务日志，比删掉账号重新导入更容易定位。"
          ],
          shot: {
            file: "oci-instances-zh.png",
            caption: "对上 web-01 的名称、区域和地址，再从右侧操作入口核对编号。无需创建新机器。"
          }
        }
      ]
    },
    en: {
      title: "Why is my running Oracle Cloud instance missing from OCI-Start?",
      shortTitle: "Find a missing instance",
      summary: "The site still works, but the VM is missing from the panel. Use its OCID to separate region, compartment, API access and sync issues.",
      note: "“Where is web-01?” The Console might say, “I found it as an administrator in the sites compartment in Tokyo.” The panel might reply, “I last checked Osaka with the key you gave me.” Work out who looked where before you change anything.",
      tags: ["Resource sync", "Instance list", "Compartments"],
      sections: [
        {
          id: "record",
          heading: "Write down the VM’s details in the Console",
          consolePath: ["Compute", "Instances", "Instance details"],
          paragraphs: [
            "Start in the Console where you usually see the VM. Select the deployment region and `Compartment`. Clear name, state and tag filters. A cached website can still display a page while its origin is down."
          ],
          steps: [
            "Open `web-01` and copy the tenancy, region identifier `ap-tokyo-1`, compartment path and instance OCID. A compartment is a folder that can contain resources in Tokyo and Osaka.",
            "Record the state and public IP on the primary network interface. Our example uses `192.0.2.20`. IPs can change and a replacement can reuse a name. Use the OCID for the final match."
          ],
          shot: {
            file: "concepts-free-tier-instance-list.png",
            caption: "Check the selected compartment. Open the instance to copy its own OCID. The compartment has a different one."
          }
        },
        {
          id: "explorer",
          heading: "Use Tenancy Explorer if you forgot the region",
          paragraphs: [
            "Search for `Tenancy Explorer` in the Console. Signing in to the home region tells you where the tenancy was established. An instance can live in another subscribed region."
          ],
          steps: [
            "Open the explorer and select a known parent compartment. Include `Show resources in subcompartments` if applicable.",
            "Filter by `Instances`, read the `Region` column for the matching row and verify it on that region’s Compute page."
          ],
          shot: {
            file: "find-instance-region.png",
            caption: "Include child compartments on the left and read type, status and region together. The lab still has boot volumes for terminating or terminated VMs."
          },
          callout: {
            type: "tip",
            title: "Recently launched or moved the VM?",
            text: "The explorer relies on a search index and only shows supported resources visible to you. Recent changes can lag. Check Compute in the target compartment directly."
          }
        },
        {
          id: "identity",
          heading: "Can the imported user see it too?",
          paragraphs: [
            "Check the signed-in user profile. In the API configuration you keep locally, `user` identifies the caller and `tenancy` identifies the account. Compare the identifiers privately. No one needs your key.",
            "An admin might see `sites` while the dedicated user can only inspect `test`. Selecting Tokyo in both places won’t grant access. Ask the admin to check group membership and read access to instances, network interfaces and boot volumes in the right compartment. See [API permissions](./restrict-api-access.html)."
          ],
          list: [
            "**Authentication fails everywhere.** Check the user, key fingerprint, clock and configuration against the [import guide](./api-key-least-privilege.html).",
            "**Only one compartment is missing.** Record the compartment path and affected OCID. Leave working imports alone."
          ]
        },
        {
          id: "oci-start",
          heading: "Sync the deployment region in OCI-Start",
          paragraphs: [
            "In OCI-Start open the tenancy list and its region list. Sync uses the saved API identity to query the root compartment and accessible child compartments in that region and update the local inventory."
          ],
          steps: [
            "Find `ap-tokyo-1` under `Demo Lab`. If only Osaka appears, clear the region search and check subscriptions and imported regions.",
            "Hover over the circular arrow, verify the Sync label and click once. Wait for the regional sync to finish. If the browser times out, allow a little time and refresh."
          ],
          shot: {
            file: "oci-sync-en.png",
            caption: "Tokyo is unsynced. Use the highlighted sync icon. The nearby plus sign starts a different workflow."
          }
        },
        {
          id: "panel-check",
          heading: "Verify the original instance after syncing",
          paragraphs: [
            "Open the instance list from Tokyo and clear the search. The example shows `web-01` with `1 C / 6 GB` and the expected public address. Open an instance action dialog to check the full OCID, then cancel without submitting.",
            "If it is still missing, record the sync time, region, compartment and a redacted error. Check another VM in the same compartment. Knowing whether a whole compartment or just one record is missing makes the service log much easier to read."
          ],
          shot: {
            file: "oci-instances-en.png",
            caption: "Match the name, region and address for web-01. Use the actions menu to check the ID without provisioning anything."
          }
        }
      ]
    }
  },
  {
    id: "arm-upgrade-2-12",
    num: "34",
    published: "2026-12-14",
    stage: "compute",
    readMin: 7,
    cover: "target",
    docs: [
      { zh: "更改实例的规格", en: "Change the shape of an instance", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/resizinginstances.htm" },
      { zh: "A1 免费用量和总配置", en: "A1 allowances and configuration totals", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm" },
      { zh: "主机容量不足", en: "Out of host capacity", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm" },
      { zh: "查看服务限制和用量", en: "Review service limits and usage", url: "https://docs.oracle.com/en-us/iaas/Content/General/Concepts/servicelimits.htm" }
    ],
    zh: {
      title: "甲骨文 ARM 只有 1+6，怎么扩容到 2+12？容量不足怎么办？",
      shortTitle: "A1 从 1+6 扩到 2+12",
      summary: "用一台在跑网站的 A1 演示。先把其他 ARM 机器占用的份额加进来，安排重启，再填目标值。容量不足时，给自动重试留一个安全的时间段。",
      note: "你想给网站机再加一颗 CPU、再添 6 GB 内存，顺手在表单里填了 1 和 6。点完一看，怎么一点没变？这两个框问的是「改完以后，这台机器一共要多少？」所以这次要填 2 和 12。还有个问题得先算明白，租户里有没有第二台 ARM？",
      tags: ["A1.Flex", "2+12", "扩容轮询"],
      sections: [
        {
          id: "target",
          heading: "认一下 1 和 6 分别在哪儿",
          consolePath: ["计算", "实例", "实例详情", "规格配置"],
          paragraphs: [
            "打开 `web-01`。规格要读到最后一段 `VM.Standard.A1.Flex`。Flex 表示能在允许范围内调配 CPU 和内存。这里 1 是 `OCPU count`，6 是 `Memory (GB)`。引导卷旁边的 50 GB 是硬盘容量。",
            "先问自己哪里不够。编译时 CPU 长时间跑满，或者应用经常因为内存不够被系统结束，这次调整可能有帮助。若报错是 `No space left on device`，先检查磁盘和文件数量，参看[引导卷扩容](./expand-boot-volume.html)。"
          ],
          shot: {
            file: "a1-capacity-shape.png",
            caption: "用这张官方选型图认 A1.Flex、1 OCPU 和 6 GB。已有机器从详情页编辑，别重新创建。"
          }
        },
        {
          id: "totals",
          heading: "把同一租户里的 A1 全加起来",
          paragraphs: [
            "以下按未升级的 Always Free 租户、主区域里的合资格 A1 举例。Oracle 免费资源页列出每月 1,500 OCPU 小时和 9,000 GB 小时，折合常驻配置合计 2 OCPU、12 GB。两项各算各的，省出内存不能抵 CPU。",
            "逐个区间查看实例，把已分配的 A1 都写下来。以 31 天连续运行举例，单台 2+12 是 `2 × 744 = 1,488` OCPU 小时，内存为 `12 × 744 = 8,928` GB 小时。当月前面用过的其他机器也要计入用量。"
          ],
          comparison: {
            textColumns: true,
            caption: "只把 web-01 从 1+6 改成 2+12",
            headings: [
              "其他 A1",
              "调整后合计",
              "怎么判断"
            ],
            rows: [
              [
                "没有",
                "2 OCPU、12 GB",
                "符合示例总配置，仍需核对本月用量"
              ],
              [
                "还有一台 1+6",
                "3 OCPU、18 GB",
                "两项均超出，先保留原配置"
              ],
              [
                "还有一台 1+1",
                "3 OCPU、13 GB",
                "小机器也要算进去"
              ]
            ]
          },
          callout: {
            type: "warn",
            title: "别把表里的合计当作整张账单",
            text: "硬盘、备份、网络等分别计算。试用或付费账号请对照自己的订阅、当月用量和价格，别靠一个免费标签判断最终费用。"
          }
        },
        {
          id: "window",
          heading: "为网站留一次重启时间",
          paragraphs: [
            "运行中变更规格会重启。先验证最近的备份能用，记录原配置和服务启动方式。把写入流量切走或展示维护页，等订单和数据库写入收尾。需要很久才能退出的应用，按它的停服流程正常关闭。"
          ],
          steps: [
            "实例详情里选 `Edit`，在 `Shape summary` 点 `Edit shape`。保持选中原来的 A1.Flex。",
            "OCPU 填 `2`，内存填 `12`。确认页面单位、费用提示和重启提醒，在维护时间内保存一次。其他规格的入口可看[通用调整教程](./resize-instance-shape.html)。"
          ],
          shot: {
            file: "a1-resize-edit.png",
            caption: "看 Shape summary 右上方的 Edit shape。图中是 E4，借它定位按钮，本文保留自己的 A1。"
          }
        },
        {
          id: "result",
          heading: "保存后，先读原机现在的状态",
          paragraphs: [
            "若提示 `Out of host capacity`，先刷新原机。仍在运行、规格还是 1+6，先恢复服务，另约时间。若已停机，先处理[原机启动](./arm-start-capacity.html)。遇到配额或权限错误，等容量没有帮助。",
            "成功后控制台应显示同一个 OCID、2 OCPU 和 12 GB。在宿主系统的 Linux 终端执行下面两行。A1 通常能看到两个可用处理器，`Mem` 行里的总内存受系统预留和单位换算影响，可能略小。最后再试网站登录。"
          ],
          code: {
            label: "在实例里查看可用 CPU 和内存",
            content: "nproc\nfree -h"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 打开 CPU 和内存设置",
          paragraphs: [
            "若准备改用 OCI-Start 操作，进入「实例与引导卷」，找到东京的 `web-01`。点行尾更多菜单，选「调整 CPU / 内存」。控制台已经改成功的话，在这里刷新核对即可。"
          ],
          shot: {
            file: "oci-resize-entry-zh.png",
            caption: "原机显示 1 C / 6 GB。右侧菜单里「调整 CPU / 内存」和「扩容引导卷」分得很清楚。"
          }
        },
        {
          id: "panel-window",
          heading: "开启后台扩容前，想好凌晨谁来验收",
          paragraphs: [
            "核对弹窗里的编号，填目标值 `2` 和 `12`。只想现在试一次，保持轮询关闭。允许后台稍后再试时，才打开「后台轮询扩容」。每次重试都有可能成功，成功就可能触发重启。"
          ],
          steps: [
            "示例 `300` 秒、`2-4` 表示按服务端时区，在凌晨两点到四点前按间隔尝试。时段不能跨午夜。临近四点发出的请求仍可能在四点后完成，要给重启和验证留够时间。",
            "维护结束前看任务状态。仍未成功且下次不允许自动重启，及时暂停任务。任务显示完成，也要回到[结果检查](#result)看云端数值和业务。"
          ],
          shot: {
            file: "oci-resize-zh.png",
            caption: "上面的 2 和 12 是目标总量。下面的时段只约束何时发起尝试，无法保证几点完成。"
          }
        }
      ]
    },
    en: {
      title: "Resize an Oracle Cloud A1 from 1 OCPU and 6 GB to 2 and 12 GB",
      shortTitle: "A1 from 1 + 6 to 2 + 12",
      summary: "Count the other A1 VMs, plan a reboot and enter the new totals. If the host is full, restrict any retries to an approved maintenance window.",
      note: "If you enter 1 and 6 expecting an extra CPU and 6 GB of RAM, the VM can look exactly the same afterward. Both fields ask, “What should this VM have in total?” The target is 2 and 12. First check whether a second Arm VM already uses part of your allowance.",
      tags: ["A1.Flex", "2 OCPUs", "Resize retries"],
      sections: [
        {
          id: "target",
          heading: "Identify the two values on the A1",
          consolePath: ["Compute", "Instances", "Instance details", "Shape configuration"],
          paragraphs: [
            "Open `web-01` and check the whole shape name, `VM.Standard.A1.Flex`. Flex allows CPU and memory changes within shape limits. Read `OCPU count` and `Memory (GB)`. The 50 GB beside the boot volume is disk space.",
            "Check what actually hurts. Long CPU saturation during builds or processes killed for lack of memory can justify resizing. For `No space left on device`, check disk space and inodes first. See [boot volume expansion](./expand-boot-volume.html)."
          ],
          shot: {
            file: "a1-capacity-shape.png",
            caption: "Use this selection screen to identify A1.Flex, 1 OCPU and 6 GB. Edit the existing VM from its details page."
          }
        },
        {
          id: "totals",
          heading: "Add up every A1 in the tenancy",
          paragraphs: [
            "This example uses eligible A1s in the home region of an Always Free tenancy. Oracle lists 1,500 OCPU-hours and 9,000 GB-hours per month, equivalent to 2 OCPUs and 12 GB in total. Spare memory allowance cannot cover CPU usage.",
            "Review each compartment and list all provisioned A1s. Over 31 days, one 2 + 12 VM uses `2 × 744 = 1,488` OCPU-hours and `12 × 744 = 8,928` GB-hours. Include any other A1 usage earlier in the month."
          ],
          comparison: {
            textColumns: true,
            caption: "Changing only web-01 from 1 + 6 to 2 + 12",
            headings: [
              "Other A1s",
              "New total",
              "Decision"
            ],
            rows: [
              [
                "None",
                "2 OCPUs, 12 GB",
                "Fits the example. Check this month’s usage too."
              ],
              [
                "One at 1 + 6",
                "3 OCPUs, 18 GB",
                "Both exceed the example. Keep the current size."
              ],
              [
                "One at 1 + 1",
                "3 OCPUs, 13 GB",
                "Even the small VM puts both totals over."
              ]
            ]
          },
          callout: {
            type: "warn",
            title: "Check the rest of the bill",
            text: "Volumes, backups and networking have their own meters. Check subscription terms, usage and prices for trial or paid accounts before relying on an eligibility badge."
          }
        },
        {
          id: "window",
          heading: "Allow time for a website restart",
          paragraphs: [
            "A running VM reboots during a shape change. Verify the backup, record the old size and check how services start. Drain traffic or show a maintenance page. Let transactions finish and shut down slow applications cleanly."
          ],
          steps: [
            "Select `Edit` on the instance and `Edit shape` in `Shape summary`. Keep the original A1.Flex selected.",
            "Enter `2` OCPUs and `12` GB of memory. Review units, cost estimates and the reboot notice. Save once during maintenance. See [other shapes](./resize-instance-shape.html) for more examples."
          ],
          shot: {
            file: "a1-resize-edit.png",
            caption: "Find Edit shape at the top right of Shape summary. The lab VM uses E4. Keep your A1 selected."
          }
        },
        {
          id: "result",
          heading: "Check the VM after saving",
          paragraphs: [
            "For `Out of host capacity`, refresh the original VM. If it still runs at 1 + 6, return it to service and schedule another attempt. If stopped, [start the original VM](./arm-start-capacity.html) first. Fix quota and permission errors separately.",
            "Verify the same OCID with 2 OCPUs and 12 GB in the Console. Run these in the VM’s Linux shell outside a container. Expect two available processors on A1. The `Mem` total can be lower due to unit conversion and reserved memory. Test a real login to the site."
          ],
          code: {
            label: "Check available processors and memory inside the VM",
            content: "nproc\nfree -h"
          }
        },
        {
          id: "oci-start",
          heading: "Open CPU and memory settings in OCI-Start",
          paragraphs: [
            "To do the change in OCI-Start, find Tokyo’s `web-01` in the instance list. Open the row menu and select Adjust CPU / memory. If the Console change already succeeded, refresh here to verify it."
          ],
          shot: {
            file: "oci-resize-entry-en.png",
            caption: "The VM still shows 1 C / 6 GB. Adjust CPU / memory and Expand boot volume are separate actions."
          }
        },
        {
          id: "panel-window",
          heading: "Decide who will check an unattended resize",
          paragraphs: [
            "Verify the OCID and enter `2` and `12`. Leave polling off for a single attempt. Enable it only if a later change is safe. Any successful retry can trigger a reboot."
          ],
          steps: [
            "The example uses `300` seconds and `2-4` in server time. Windows cannot span midnight. A change started just before 04:00 may finish later.",
            "Before maintenance ends, pause any pending task if a later reboot is unsafe. Even after completion, [check the result](#result) in OCI and in the application."
          ],
          shot: {
            file: "oci-resize-en.png",
            caption: "The top fields are the new totals. The Chinese polling controls below determine when attempts may start, not when a reboot finishes."
          }
        }
      ]
    }
  }
);
