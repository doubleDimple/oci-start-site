/* OCI-Start guides 22–24 */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "restrict-api-access",
    num: "22",
    published: "2026-12-14",
    stage: "security",
    readMin: 8,
    cover: "user",
    docs: [
      { zh: "建立用户组", en: "Create a group", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/groups/create-groups.htm" },
      { zh: "创建专用用户", en: "Create a user", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/users/create-user-accounts.htm" },
      { zh: "创建 IAM 策略", en: "Create an IAM policy", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/policymgmt/managingpolicies_topic-To_create_a_policy.htm" },
      { zh: "查询和创建实例的授权示例", en: "Policies for reading and launching instances", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/policiescommon/commonpolicies.htm" },
      { zh: "计算与网络操作所需权限", en: "Core service permissions", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/Reference/corepolicyreference.htm" },
      { zh: "用命令行列出实例", en: "List instances with the CLI", url: "https://docs.oracle.com/en-us/iaas/tools/oci-cli/latest/oci_cli_docs/cmdref/compute/instance/list.html" }
    ],
    zh: {
      title: "甲骨文 API 只用来查实例、抢机，怎么限制权限？",
      shortTitle: "给 API 限权与一键降权",
      summary: "已经导入了管理员的私钥，能换成专用账号吗？先在控制台给一个用户开通只读查询，再看创建实例还要哪些权限。",
      note: "给管理员再生成一把密钥，两把密钥能做的事还是一样的。每次查机器，OCI 都要问两句话。「这条请求是谁发的？」它核对签名，认出用户。「这个人能看哪几台机器？」它再去查用户属于哪些组、策略给了哪些权限。要把日常操作和管理员权限分开，得从用户开始。",
      tags: ["受限 API", "一键降权", "IAM 策略"],
      sections: [
        {
          id: "scope",
          heading: "拿一台测试机做对照",
          consolePath: ["计算", "实例", "实例详情"],
          paragraphs: [
            "假设你在根区间下面有一个叫 `Lab` 的区间，里面有台 `web-01`。区间（Compartment）是 OCI 把资源分开管理的地方。点进这台机器，记下区域和所在区间，再到「身份与安全 → 区间」复制 **Lab 的 OCID**。这串编号以 `ocid1.compartment.` 开头。",
            "下面用默认身份域演示。先做一个只读练习，目标是让专用用户列出这台机器。如果只想把已经导入的租户改成受限模式，读完权限对照表就可以[直接去切换](#oci-start)，不用手工和自动各建一套。"
          ]
        },
        {
          id: "group",
          heading: "建一个组，先别把管理员加进去",
          consolePath: ["身份与安全", "域", "Default", "用户管理", "组"],
          paragraphs: [
            "用有权管理用户、组和策略的账号操作。在「组」这张表点 **创建组**，名称填 `LabReaders`，描述写「查询 Lab 的实例」。先让用户列表空着，点创建。旧版界面的 Groups 在域详情左侧。"
          ],
          shot: {
            file: "api-limited-group.png",
            caption: "图中示例名是 oci-group。这里填 LabReaders，下方 Users 暂时不选。"
          }
        },
        {
          id: "user",
          heading: "新用户只勾刚才那个组",
          paragraphs: [
            "回到同一页上方的「用户」，点 **创建**。填写姓名和自己管理的邮箱。若要用 `lab-reader` 作为用户名，关掉「使用电子邮件地址作为用户名」，再分别填写用户名和邮箱。",
            "在 Groups 搜索 `LabReaders`，只勾这一行。创建后重新点开用户，看组成员身份。一个人可以同时在好几个组里。把管理员放进只读组，原有的管理权限依然有效。"
          ],
          shot: {
            file: "api-limited-user.png",
            caption: "对照最下面的 Groups。示例只选业务组，Administrators 留空。"
          }
        },
        {
          id: "policy",
          heading: "让 LabReaders 能读到 Lab 的实例",
          consolePath: ["身份与安全", "策略", "创建策略"],
          paragraphs: [
            "回到「身份与安全」，在 Identity 下面打开 Policies。把策略所在区间选在根区间，点「创建策略」，取名 `ReadLabInstances`，补一句用途说明。",
            "这里有两个位置容易弄混。上方的区间决定这条策略放在哪儿，下面那句 `in compartment Lab` 决定授权管到哪儿。示例假设 Lab 直接位于根区间，权限也会传给它的子区间。"
          ],
          shot: {
            file: "api-limited-policies.png",
            caption: "从 Identity 下的 Policies 进入，域内的密码策略管的是登录密码。"
          }
        },
        {
          id: "statement",
          heading: "打开手动编辑器，只写一条授权",
          paragraphs: [
            "打开 Show manual editor，按实际组名和区间名改下面这一行，再点创建。`read instances` 允许读取实例信息，包含用户提供的元数据。不要在元数据里存密码。"
          ],
          shot: {
            file: "api-limited-editor.png",
            caption: "红框是手动编辑开关。原图的示例给服务授权，练习时请用下方给用户组的语句。"
          },
          code: {
            label: "默认域 · 只读示例",
            content: "Allow group LabReaders to read instances in compartment Lab"
          }
        },
        {
          id: "check",
          heading: "怎么知道这次用的确实是新用户？",
          paragraphs: [
            "按[获取 API 配置和私钥](./api-key-least-privilege.html)给专用用户配置签名密钥。若由管理员代办，从用户列表点进专用用户的详情再添加。核对配置的 `user` 和指纹，别又复制成了右上角管理员自己的。",
            "如果电脑装了 Oracle 的命令行工具（OCI CLI），在本机的 `~/.oci/config` 末尾另起一段，把新配置第一行的 `[DEFAULT]` 改成 `[LAB_READER]`，填好专用用户的私钥路径。原来的配置段保留。",
            "把命令里的 `<region>` 换成实例所在的区域标识，例如 `ap-tokyo-1`，把 `<compartment-ocid>` 换成 Lab 的 OCID。两处都去掉尖括号。运行后，列表里应该能看到 `web-01`。空列表先查区域和区间，遇到权限错误就查组和策略，刚改完可以等几分钟再试。"
          ],
          code: {
            label: "在自己的电脑上查询",
            content: "oci compute instance list --profile LAB_READER \\\n  --region '<region>' --compartment-id '<compartment-ocid>' \\\n  --query 'data[].\"display-name\"'"
          },
          callout: {
            type: "tip",
            title: "查询成功只验证了这一次读取",
            text: "还要复查其他组和已有策略，尤其是租户范围的授权。验证权限不用去点「终止实例」。"
          }
        },
        {
          id: "launch",
          heading: "能看实例了，为什么还不能抢机？",
          paragraphs: [
            "抢机就是在有容量时创建新实例。OCI 还要读取镜像、创建网卡、使用子网并准备启动盘。查看官方「创建实例」授权示例时，把网络和实例各自在哪个区间也对上。上面的只读语句单独用来练习查询。"
          ],
          comparison: {
            textColumns: true,
            caption: "按你实际要做的事选权限",
            headings: ["想做的事", "需要核对", "可以先关掉"],
            rows: [
              ["只看机器", "实例、区域和相关资源查询", "创建、开关机、删除"],
              ["在已有子网抢机", "查询、创建实例及关联网络权限", "自动建网、删除实例"],
              ["重启已有机器", "查询和实例电源操作", "新建机器和用户管理"]
            ]
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 给现有租户一键降权",
          consolePath: ["OCI-Start", "OCI 租户管理", "…", "一键降权"],
          steps: [
            "已有普通 API 的租户，先把原始配置和配套私钥安全备份，确认以后能找到。后续更新授权还需要原始 API。首次导入时直接选「创建受限 API」即可。",
            "填专用用户名，逐项检查默认勾选。只在现有子网开机，保留「基础资源查询」「创建实例与抢机」及联动项。不用的开关机、账单和流量查询可以取消。注意，面板自动生成的策略用的是 `in tenancy`，选中的操作可能覆盖整个租户。如果只允许管理 Lab，请保留手工限定的区间范围，先别提交降权。",
            "提交后等租户列表显示「受限 API」，同步原区域，对照实例和任务。缺权限时用「更新云端权限」。页面超时先查模式，避免重复提交。"
          ],
          callout: {
            type: "warn",
            title: "原来的密钥去哪了？",
            text: "面板替换本地凭证，云端原用户和密钥仍在。若怀疑旧私钥已泄露，立即在 OCI 撤销对应指纹，检查审计记录，并给受影响的任务换凭证。"
          }
        }
      ]
    },
    en: {
      title: "How much OCI access does a launch task need?",
      shortTitle: "Restrict API access",
      summary: "Set up a dedicated user that can list instances in one compartment. Then decide what a launch task needs and switch an existing tenant off admin credentials.",
      note: "A second signing key on the administrator account still acts as that administrator. OCI checks the signature to identify the user, then evaluates the grants that apply to that user. Start with a separate identity for everyday work.",
      tags: ["Restricted API", "IAM policy", "Launch tasks"],
      sections: [
        {
          id: "scope",
          heading: "Choose a known instance for the test",
          consolePath: ["Compute", "Instances", "Instance details"],
          paragraphs: [
            "Suppose the top-level compartment `Lab` contains a VM called `web-01`. A compartment groups resources for access control. Open the VM, note its region and compartment, then open Identity & Security → Compartments. Copy the **Lab compartment OCID**, starting with `ocid1.compartment.`.",
            "This example uses the Default identity domain. The first test is to list that VM. To switch an existing tenant automatically, review the permissions table and [skip to the switch](#oci-start). You only need one provisioning method."
          ]
        },
        {
          id: "group",
          heading: "Create a group for the new identity",
          consolePath: ["Identity & Security", "Domains", "Default", "User management", "Groups"],
          paragraphs: [
            "Use an account allowed to manage users, groups and policies. In the Groups table choose **Create group**. Name it `LabReaders`, describe its purpose and leave the members empty. Select Create. Older domains show Groups in the left navigation."
          ],
          shot: {
            file: "api-limited-group.png",
            caption: "The lab uses oci-group. Enter LabReaders instead and leave Users empty for now."
          }
        },
        {
          id: "user",
          heading: "Add a dedicated user to that group",
          paragraphs: [
            "In the Users table on the same page select **Create**. Enter the required names and an email address you control. To use `lab-reader` as the username, clear Use the email address as the username and fill in both fields.",
            "Search Groups for `LabReaders`, select that row only and create the user. Reopen the user to check memberships. Grants from different groups add up. Joining a read-only group leaves an administrator’s existing privileges intact."
          ],
          shot: {
            file: "api-limited-user.png",
            caption: "In Groups, the example selects an application group and leaves Administrators unchecked."
          }
        },
        {
          id: "policy",
          heading: "Grant access to instances in Lab",
          consolePath: ["Identity & Security", "Policies", "Create policy"],
          paragraphs: [
            "Under Identity & Security open Policies under Identity. Select the root compartment for the policy, choose Create policy, name it `ReadLabInstances` and describe its purpose.",
            "The compartment picker controls where the policy lives. The words `in compartment Lab` set its scope. This example assumes Lab is a direct child of root. The grant also applies to its descendants."
          ],
          shot: {
            file: "api-limited-policies.png",
            caption: "Open Policies under Identity. Password policies inside a domain govern sign-in passwords."
          }
        },
        {
          id: "statement",
          heading: "Enter one statement in the manual editor",
          paragraphs: [
            "Turn on Show manual editor. Substitute your group and compartment names in the line below and select Create. `read instances` includes user-supplied instance metadata. Keep secrets out of metadata."
          ],
          shot: {
            file: "api-limited-editor.png",
            caption: "The box marks the manual editor. The original shows a service grant. Use the group statement below for this exercise."
          },
          code: {
            label: "Default domain · read-only example",
            content: "Allow group LabReaders to read instances in compartment Lab"
          }
        },
        {
          id: "check",
          heading: "Verify which user made the request",
          paragraphs: [
            "Follow [the signing key guide](./api-key-least-privilege.html) for the dedicated user. An administrator working on its behalf should open that user from the Users list. Match `user` and the fingerprint to the dedicated identity before testing.",
            "If you have the Oracle Cloud command line interface (OCI CLI), append the new profile to `~/.oci/config`. Change the new section header from `[DEFAULT]` to `[LAB_READER]` and set the local path to the dedicated user’s private key. Keep existing profiles intact.",
            "Replace `<region>` with the VM’s region identifier, such as `ap-tokyo-1`, and `<compartment-ocid>` with the OCID of Lab. Remove the angle brackets. Look for `web-01`. Check the region and compartment for an empty result. For an authorization error, review membership and policy and allow a few minutes for propagation."
          ],
          code: {
            label: "On your computer",
            content: "oci compute instance list --profile LAB_READER \\\n  --region '<region>' --compartment-id '<compartment-ocid>' \\\n  --query 'data[].\"display-name\"'"
          },
          callout: {
            type: "tip",
            title: "A successful read tests one operation",
            text: "Review all memberships and inherited grants, especially tenancy-wide ones. There is no need to test with a destructive operation."
          }
        },
        {
          id: "launch",
          heading: "What does a launch need beyond read access?",
          paragraphs: [
            "A capacity retry submits a launch request. The launch also needs access to the image, a new network interface, a subnet and boot storage. When reviewing Oracle’s launch policy example, check the network and compute compartments separately. The single read statement above is for practicing inventory queries."
          ],
          comparison: {
            textColumns: true,
            caption: "Match access to the job",
            headings: ["Task", "Check", "Leave off initially"],
            rows: [
              ["Inventory", "Read instances, regions and related resources", "Launch, power and terminate"],
              ["Launch in an existing subnet", "Read resources, launch and attach networking", "Network creation and termination"],
              ["Reboot a VM", "Inventory and power actions", "Launch and user administration"]
            ]
          }
        },
        {
          id: "oci-start",
          heading: "Switch an existing tenant in OCI-Start",
          consolePath: ["OCI-Start", "OCI Tenants", "…", "Restrict API access"],
          steps: [
            "For a tenant using ordinary credentials, secure the original configuration and matching private key first. Future permission updates require them. For a new import choose Create restricted API.",
            "Choose a dedicated username and review the defaults. For an existing subnet keep Resource inventory, Create instances and capacity retry, and their dependencies. Clear unneeded power, billing and traffic permissions. Generated statements use `in tenancy`. Selected operations can apply across the tenancy. If access must be limited to Lab, keep the manually scoped policy and stop before submitting the switch.",
            "Wait for Restricted API in the tenant list. Sync the original region and check instances and tasks. Use Update cloud permissions for missing access. After a timeout check the mode before retrying."
          ],
          callout: {
            type: "warn",
            title: "What happens to the old key?",
            text: "The panel replaces its stored credentials. The original OCI user and key remain. If a key may be exposed, revoke that fingerprint in OCI immediately, review Audit and replace affected credentials."
          }
        }
      ]
    }
  },
  {
    id: "a1-launch-errors",
    num: "23",
    published: "2026-12-14",
    stage: "compute",
    readMin: 6,
    docs: [
      { zh: "主机容量不足", en: "Out of host capacity", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm" },
      { zh: "查看租户限额", en: "View tenancy limits", url: "https://docs.oracle.com/en-us/iaas/Content/General/service-limits/view-tenancy.htm" },
      { zh: "错误代码与重试建议", en: "API errors and retry guidance", url: "https://docs.oracle.com/en-us/iaas/Content/API/References/apierrors.htm" },
      { zh: "免费实例可用范围", en: "Always Free compute", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm" }
    ],
    zh: {
      title: "甲骨文 ARM 一直开不出来，什么时候值得重试？",
      shortTitle: "ARM 开机失败排查",
      summary: "看到 Out of host capacity、LimitExceeded、QuotaExceeded 或 429 时，分别去哪儿查？用一台 1 核 6 GB 的 A1 把下一步说清楚。",
      note: "昨晚挂上任务，今天早上看，失败次数又多了几百次。此时最有用的是最近一条完整报错。哪怕只多了一个词，接下来的操作也可能从「再等一等」变成「先把任务停下来」。",
      tags: ["抢机", "A1.Flex", "服务限额"],
      sections: [
        {
          id: "request",
          heading: "先确认你在申请哪一台机器",
          consolePath: ["计算", "实例", "创建实例", "映像和规格"],
          paragraphs: [
            "对照上一次的请求，先看右上角的区域，再记下区间、可用性域（AD）、镜像、规格和磁盘大小。AD 是一个区域里独立的机房分区。同一区域有几个 AD 时，它们能分配的机器可能不同。如果原机已经是 Stopped，请看[原机启动失败](./arm-start-capacity.html)。",
            "本例要的是 `VM.Standard.A1.Flex`，1 OCPU、6 GB 内存，镜像要支持 Arm。若刚才点完「创建」页面一直在转，先回实例列表，切到相同区域和区间，用名称和创建时间找一遍。已经有一台 Provisioning 的，就等它完成。"
          ],
          shot: {
            file: "a1-capacity-shape.png",
            caption: "红框里能同时看到 A1.Flex、1 OCPU 和 6 GB。Always Free-eligible 表示有资格使用免费额度，库存还要等提交时确认。"
          }
        },
        {
          id: "message",
          heading: "把报错里最有用的几个字找出来",
          paragraphs: [
            "展开错误详情，保留时间、错误码、Message 和请求编号 `opc-request-id`。错误码说明是哪类问题，Message 常会点出具体资源。比如报的是存储容量，光把 CPU 从 2 调成 1 解决不了。"
          ],
          comparison: {
            textColumns: true,
            caption: "创建失败后，先做哪一步",
            headings: ["报错", "哪里卡住了", "先做什么"],
            rows: [
              ["Out of host capacity", "当前放置条件下没有合适主机", "稍后再试，或检查其他 AD"],
              ["LimitExceeded", "租户的某项服务限额", "按报错中的资源名查余量"],
              ["QuotaExceeded", "管理员给区间设了上限", "请管理员核对区间配额"],
              ["429 TooManyRequests", "短时间请求太多", "暂停重复任务，逐步拉长间隔"],
              ["401 NotAuthenticated", "请求签名未通过验证", "核对指纹、私钥和时钟"],
              ["NotAuthorizedOrNotFound", "资源找不到或用户没有权限", "核对区域、资源编号和授权"]
            ]
          }
        },
        {
          id: "limit",
          heading: "Available 明明有 2，怎么还报错？",
          consolePath: ["治理和管理", "租户管理", "限制、配额和使用情况"],
          steps: [
            "选 Compute，把 Scope 切到报错对应的区域或 AD，Compartment 选目标区间。在 Resource 里搜 A1，分别看核心和内存相关的项目。若报错指向卷，再选 Block Volume 查对应项。",
            "看清单位。假设还剩 2 个核心，内存却只剩 4 GB，申请 1 核 6 GB 仍差 2 GB。读完 Service Limit（上限）、Usage（已用）、Available（可用）再决定改哪项。"
          ],
          shot: {
            file: "a1-capacity-limits.png",
            caption: "这张官方图用 E2 举例。跟着看 Service、Scope、Resource 和右边的 Available，查 ARM 时要换到 A1 的行。"
          },
          callout: {
            type: "tip",
            title: "这里还剩多少，跟免费额度是两笔账",
            text: "问 Available「我还能申请几个核」，它能答你「2 个」。接着问「现在有空机器吗」，得看创建时的主机容量。想知道新机器是否在免费范围内，还得[把已有实例和云盘加起来](./concepts-free-tier.html)。"
          }
        },
        {
          id: "retry",
          heading: "只有容量不足，下一次怎么试？",
          paragraphs: [
            "确认是主机容量不足后，如果手动指定了故障域（Fault domain，AD 内更小的放置范围），在业务允许时改回自动选择。区域里还有支持 A1 的其他 AD，可以换一个。只有一个 AD 就稍后再试。",
            "换 AD 后，重新检查子网是否覆盖那里，已有卷能不能在目标 AD 使用。为了试库存顺手换到副区或其他 Flex 规格前，先看[跨区域费用](./first-day-account.html)。碰到 429 时先减慢所有并行请求。"
          ]
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 只停出错的那条任务",
          consolePath: ["OCI-Start", "开机任务", "配置详情", "实时日志"],
          steps: [
            "按账号、区域和架构找到分组，点「配置详情」。按任务编号打开「实时日志」。连接后等下一条记录，刚打开的空白页不代表之前没跑过。",
            "报权限或限额错误时，对这条配置点「停止任务」，分别查[受限 API](./restrict-api-access.html)或「查看配额」。停止调度会保留已有实例。不要用「批量停止」代替，它会影响其他账号。",
            "修改循环间隔时看清单位是秒。每日时段用面板服务端时区。确认列表没有重复的实例，再启动这一条，最后回控制台核对 Running 状态和数量。"
          ]
        }
      ]
    },
    en: {
      title: "Why won’t my OCI Arm instance launch?",
      shortTitle: "Arm launch errors",
      summary: "Read Out of host capacity, LimitExceeded, QuotaExceeded and HTTP 429 for a 1 OCPU, 6 GB A1 request. Decide when to wait and when to change the request.",
      note: "After a night of retries the counter says hundreds of attempts failed. Start with the last complete error. A single word can change the next step from waiting for capacity to pausing the task and correcting its settings.",
      tags: ["Capacity", "A1.Flex", "Service limits"],
      sections: [
        {
          id: "request",
          heading: "Identify the exact request",
          consolePath: ["Compute", "Instances", "Create instance", "Image and shape"],
          paragraphs: [
            "Note the region at the top right, compartment, availability domain (AD), image, shape and disk size from the last request. An AD is an isolated location within a region. Capacity can vary across ADs in the same region. For an existing VM in Stopped state, see [starting the original VM](./arm-start-capacity.html).",
            "Here the target is `VM.Standard.A1.Flex` with 1 OCPU, 6 GB of memory and an Arm-compatible image. If Create appeared to hang, return to Instances in the same region and compartment. Check the name and creation time. Give any matching Provisioning instance time to finish."
          ],
          shot: {
            file: "a1-capacity-shape.png",
            caption: "The shape summary shows A1.Flex, 1 OCPU and 6 GB. Always Free-eligible describes eligibility. Capacity is checked at launch."
          }
        },
        {
          id: "message",
          heading: "Read the error code alongside the message",
          paragraphs: [
            "Expand the error details. Keep the time, code, message and `opc-request-id`. The code identifies the class of failure. The message often names the resource. Changing CPU from 2 to 1 will leave a storage error unresolved."
          ],
          comparison: {
            textColumns: true,
            caption: "First action after a failed launch",
            headings: ["Message", "What blocked the launch", "First action"],
            rows: [
              ["Out of host capacity", "No host matches this placement", "Wait or check another AD"],
              ["LimitExceeded", "A tenancy service limit", "Look up the named resource"],
              ["QuotaExceeded", "A compartment quota", "Check with its administrator"],
              ["429 TooManyRequests", "Too many requests", "Pause duplicates and back off"],
              ["401 NotAuthenticated", "Signature failed", "Check key, fingerprint and clock"],
              ["NotAuthorizedOrNotFound", "Missing resource or access", "Check region, OCID and grants"]
            ]
          }
        },
        {
          id: "limit",
          heading: "How can Available be 2 and a launch still fail?",
          consolePath: ["Governance & Administration", "Tenancy Management", "Limits, Quotas and Usage"],
          steps: [
            "Select Compute. Match Scope to the region or AD in the error and select the target compartment. Search Resource for A1 and check cores and memory separately. For a volume error switch to Block Volume.",
            "Check units. With 2 cores and 4 GB of memory available, a 1 OCPU, 6 GB VM is still 2 GB short. Read Service Limit, Usage and Available for each line before changing the request."
          ],
          shot: {
            file: "a1-capacity-limits.png",
            caption: "Oracle illustrates the filters with E2. Follow Service, Scope, Resource and Available, then select the A1 rows for Arm."
          },
          callout: {
            type: "tip",
            title: "Check the free allowance separately",
            text: "Available can tell you that you may request two more cores. Host capacity at launch determines whether a machine is available. [Add up existing instances and volumes](./concepts-free-tier.html) to check free eligibility."
          }
        },
        {
          id: "retry",
          heading: "Retry a capacity error deliberately",
          paragraphs: [
            "For a capacity error, check whether you pinned a fault domain, a smaller placement group within an AD. Allow automatic placement if the workload permits. Try another supported AD in the same region if available. With only one AD, wait and try later.",
            "After changing ADs, check subnet coverage and the location of existing volumes. Review [regional charges](./first-day-account.html) before changing regions or Flex shapes. A 429 calls for slowing concurrent requests across tasks."
          ]
        },
        {
          id: "oci-start",
          heading: "Pause one failing task in OCI-Start",
          consolePath: ["OCI-Start", "Boot tasks", "Configurations", "Live logs"],
          steps: [
            "Locate the account, region and architecture. Open Configurations, match the task ID and select Live logs. Wait for a new entry after connecting. An empty initial view says nothing about earlier attempts.",
            "For access or limit errors, select Stop task for this configuration and check [API access](./restrict-api-access.html) or View quotas. Stopping the schedule keeps existing VMs. Stop all running affects other accounts.",
            "The retry interval is in seconds. Daily windows use the server time zone. Check for duplicates before restarting this task. Verify the final number of Running instances in the Console."
          ]
        }
      ]
    }
  },
  {
    id: "always-free-idle",
    num: "24",
    published: "2026-12-14",
    stage: "ops",
    readMin: 6,
    docs: [
      { zh: "免费实例的闲置判定", en: "Idle compute instances", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm" },
      { zh: "实例监控指标", en: "Compute instance metrics", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/computemetrics.htm" },
      { zh: "在指标资源管理器中查询", en: "Query metrics", url: "https://docs.oracle.com/en-us/iaas/Content/Monitoring/Tasks/query-metric.htm" },
      { zh: "网卡收发数据", en: "VNIC metrics", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Reference/vnicmetrics.htm" }
    ],
    zh: {
      title: "收到甲骨文免费实例闲置提醒，怎么查是哪台机器？",
      shortTitle: "闲置回收与监控指标",
      summary: "一封邮件提到回收，控制台却还显示 Running。先对上实例编号，再看过去七天的 CPU、网络和内存，最后把重要数据核实一遍。",
      note: "一台小网站每天都有人访问，为什么还会收到闲置提醒？网站有访客，说明服务在工作。Oracle 判断免费实例是否闲置时，看的却是这段时间内它用了多少计算和网络资源。",
      tags: ["Always Free", "闲置回收", "CPU P95"],
      sections: [
        {
          id: "notice",
          heading: "有两台都叫 web，先对编号",
          consolePath: ["计算", "实例", "目标实例", "详细信息"],
          paragraphs: [
            "从保存的[控制台入口](https://cloud.oracle.com/)登录。把通知里的日期、区域和资源编号抄下来，检查通知说的是免费实例闲置、试用到期，还是其他维护。下面只讲 **Idle Always Free compute instances**。只发现实例被关机，却没收到闲置通知，可以先[查关机记录](./instance-stop-audit.html)。",
            "切到通知里的区域，选对区间，点进实例。展开 OCID，核对 `ocid1.instance.` 开头的完整编号。若通知没有列出编号，按区域、区间、规格逐台核对，别凭同名就停机。Running 表示此刻在运行，通知里还要看生效时间。"
          ],
          shot: {
            file: "idle-instance-monitoring.png",
            caption: "确认实例名和编号后，在同一台实例的详情页打开 Monitoring。"
          }
        },
        {
          id: "criteria",
          heading: "七天里，Oracle 看哪几项？",
          paragraphs: [
            "按 Oracle 的免费资源说明，在同一段 **7 天**里，适用于这台机器的条件同时满足，实例可能被判定为空闲并被回收。A1 和 AMD 看的是不同组合。"
          ],
          comparison: {
            caption: "免费实例的闲置条件",
            headings: ["观察项", "AMD Micro", "Ampere A1"],
            rows: [
              ["CPU 使用率第 95 百分位", "低于 20%", "低于 20%"],
              ["网络利用率", "低于 20%", "低于 20%"],
              ["内存利用率", "不适用", "低于 20%"]
            ]
          },
          callout: {
            type: "tip",
            title: "P95 用大白话怎么理解？",
            text: "把一批 CPU 读数从小到大排好，排到大约 95% 位置的那个值就是 P95。假设 100 次里有 98 次是 3%，两次冲到 100%，P95 仍是 3%。只看那两次尖峰容易误判。"
          }
        },
        {
          id: "charts",
          heading: "图上有一段跑满了，先看图例",
          steps: [
            "在 Monitoring 里选覆盖通知所指日期的时间范围。没有时间范围时，先回看最近七天，记录图上时区。确认资源是单台实例。",
            "找到 CPU Utilization 和 Memory Utilization。图例里的 Mean 是每个时间段的平均值。需要细看时，从图表菜单进入 Metrics Explorer，选择 `oci_computeagent`，用 `resourceId` 限定实例，查询 `CpuUtilization`。",
            "就算选了百分位统计，也要看每个点覆盖多久。每小时各算一次 P95，跟七天样本放在一起算一次的结果可能不同。再看网络收发趋势，字节数和利用率的百分比不能直接比较。"
          ],
          shot: {
            file: "idle-metrics-mean.png",
            caption: "官方示例展示的是实例池。红框标出的统计方式是 Mean，右侧曲线回落也只是这一小段时间的表现。核查通知请换回具体实例。"
          }
        },
        {
          id: "gaps",
          heading: "曲线断了一截，能当成零吗？",
          paragraphs: [
            "先把时间范围缩到有缺口的那一天，查当时有没有停机或重启。整张图都空时，先检查区域、区间、查看指标的权限，再到实例的 Oracle Cloud Agent 插件列表查看 Compute Instance Monitoring 的状态。",
            "没有收到采样时，你只知道缺了数据。可以对照网卡指标和应用日志判断当时有没有请求。保留监控，别靠卸载插件或人为跑满 CPU 来赌是否回收。"
          ]
        },
        {
          id: "protect",
          heading: "今天就能做完的一次备份核对",
          paragraphs: [
            "以一个博客为例。登录服务器，用 `findmnt -T /var/www` 看网站目录在哪块盘，路径换成自己的。再找数据库实际存放位置，确认上传目录和配置文件也在备份范围内。"
          ],
          steps: [
            "给数据库做一致性导出，备份网站文件。若另挂了数据盘，[引导卷备份](./boot-volume-backup.html)只包含系统盘上的内容。",
            "在实例之外保留一份受保护的副本。下载一张近期上传的图片打开看看，在隔离的测试库里核对最近一篇文章。记录验证日期。",
            "需要持续在线的服务，按通知时间留出迁移余量。操作前核对新资源费用。闲置通知本身不能用来断定整个租户被停用。"
          ]
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 对照云监控和网卡数据",
          consolePath: ["OCI-Start", "Redwood", "云监控与告警"],
          paragraphs: ["选同一租户、区域和实例，先看「CPU 使用率」和「内存使用率」。再选「VCN 网卡出流量」，看同一时段有没有流量。两套数据的采集位置不同，能帮助判断是服务安静还是系统里的监控没上报。", "面板的告警按你设的规则触发。最终是否回收、涉及哪台、什么时间处理，以 Oracle 发给该租户的通知为准。"]
        }
      ]
    },
    en: {
      title: "Which Always Free instance triggered an idle notice?",
      shortTitle: "Idle notices and metrics",
      summary: "Match a notice to a running VM, review seven days of CPU, network and memory activity, and verify that your data is recoverable.",
      note: "A small website can serve visitors every day while using very little machine capacity. To interpret an idle notice, look at the resource utilization Oracle measures over time.",
      tags: ["Always Free", "Reclamation", "CPU P95"],
      sections: [
        {
          id: "notice",
          heading: "Tell two VMs named web apart",
          consolePath: ["Compute", "Instances", "Select the VM", "Details"],
          paragraphs: [
            "Sign in through the [Console](https://cloud.oracle.com/). Note the dates, region and resource identifier in the notice. Check whether it concerns idle Always Free compute, trial expiry or maintenance. This guide covers **idle Always Free compute**. If the VM stopped without an idle notice, [check the shutdown record](./instance-stop-audit.html).",
            "Switch to the region and compartment, open the instance and compare its complete `ocid1.instance.` OCID. If no ID is listed, narrow the candidates by region, compartment and shape. Leave similar names alone until identified. Running describes the present state. Check the effective date in the notice."
          ],
          shot: {
            file: "idle-instance-monitoring.png",
            caption: "After matching the name and OCID, open Monitoring on that instance."
          }
        },
        {
          id: "criteria",
          heading: "Read the seven-day criteria",
          paragraphs: [
            "Oracle lists a **seven-day** window. An Always Free instance may be reclaimed when all applicable idle conditions hold over that window. The combination depends on the shape."
          ],
          comparison: {
            caption: "Idle criteria for Always Free instances",
            headings: ["Measure", "AMD Micro", "Ampere A1"],
            rows: [
              ["CPU utilization at the 95th percentile", "Below 20%", "Below 20%"],
              ["Network utilization", "Below 20%", "Below 20%"],
              ["Memory utilization", "N/A", "Below 20%"]
            ]
          },
          callout: {
            type: "tip",
            title: "What does P95 tell you?",
            text: "Sort the CPU readings from low to high and look about 95% of the way along. With 98 samples at 3% and two at 100%, P95 is still 3%. Two tall spikes tell very little about the rest of the week."
          }
        },
        {
          id: "charts",
          heading: "Check the chart settings before reading a spike",
          steps: [
            "Set Monitoring to the dates mentioned in the notice. If no dates are given, start with the last seven days. Check the time zone and confirm that the chart targets one VM.",
            "Find CPU Utilization and Memory Utilization. Mean averages each interval. For more detail open Metrics Explorer from the chart menu. Select `oci_computeagent`, scope `resourceId` to the instance and query `CpuUtilization`.",
            "Check the interval even when using a percentile statistic. An hourly P95 series can differ from one percentile over seven days. Review network trends separately. Byte counts and utilization percentages use different units."
          ],
          shot: {
            file: "idle-metrics-mean.png",
            caption: "This lab shows an instance pool. The statistic reads Mean and the drop covers a short interval. Use your individual VM to investigate a notice."
          }
        },
        {
          id: "gaps",
          heading: "Read gaps separately from zero",
          paragraphs: [
            "Zoom in on the missing day and check for a stop or restart. For a completely blank chart check region, compartment and metric permissions. Then inspect Compute Instance Monitoring in the instance’s Oracle Cloud Agent plugins.",
            "A gap means samples are missing. Cross-check VNIC metrics and application logs for requests during that period. Keep monitoring enabled and avoid artificial CPU load or removing the agent in an attempt to influence reclamation."
          ]
        },
        {
          id: "protect",
          heading: "Verify a backup today",
          paragraphs: [
            "For a blog, run `findmnt -T /var/www` with your actual site path to identify its disk. Locate the database, uploaded media and configuration files as well."
          ],
          steps: [
            "Create a consistent database export and back up site files. A [boot volume backup](./boot-volume-backup.html) covers only the boot disk. Include any separate data disk.",
            "Keep a protected copy outside the instance. Open a recently uploaded image from that copy and check the latest post in an isolated test database. Record the test date.",
            "For services that require continuity, allow time to move before the notice date and check replacement costs. An idle VM notice alone tells you nothing conclusive about a tenancy suspension."
          ]
        },
        {
          id: "oci-start",
          heading: "Compare VM and VNIC metrics in OCI-Start",
          consolePath: ["OCI-Start", "Redwood", "Monitoring & Alarms"],
          paragraphs: [
            "Select the same tenant, region and VM. Review CPU Utilization and Memory Utilization, then select VCN Egress for the same time window. These metrics come from different sources, which helps distinguish a quiet service from missing guest reports.",
            "Panel alarms follow rules you configure. Use the Oracle notice for the affected resource, schedule and any reclamation decision."
          ]
        }
      ]
    }
  }
);
